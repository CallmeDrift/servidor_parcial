import { getMessaging } from '../config/firebase';
import { deleteToken, getTokensByEmail } from '../models/TokenModel';
function chunkArray(arr, size) {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
        chunks.push(arr.slice(i, i + size));
    }
    return chunks;
}
export async function sendPushToRecipient(input) {
    const tokens = await getTokensByEmail(input.recipientEmail);
    if (!tokens.length) {
        return {
            ok: false,
            message: 'El destinatario no tiene tokens FCM registrados',
            successCount: 0,
            failureCount: 0,
        };
    }
    const messaging = getMessaging();
    const tokenBatches = chunkArray(tokens, 500);
    let successCount = 0;
    let failureCount = 0;
    const invalidTokens = [];
    for (const batch of tokenBatches) {
        const response = await messaging.sendEachForMulticast({
            tokens: batch,
            notification: {
                title: input.title,
                body: input.content,
            },
            data: {
                senderEmail: input.senderEmail,
                recipientEmail: input.recipientEmail,
            },
        });
        successCount += response.successCount;
        failureCount += response.failureCount;
        response.responses.forEach((result, index) => {
            if (!result.success) {
                const code = result.error?.code;
                if (code === 'messaging/registration-token-not-registered' || code === 'messaging/invalid-registration-token') {
                    const failedToken = batch[index];
                    if (failedToken) {
                        invalidTokens.push(failedToken);
                    }
                }
            }
        });
    }
    if (invalidTokens.length) {
        await Promise.all(invalidTokens.map((token) => deleteToken(token)));
    }
    return {
        ok: true,
        message: 'Notificación procesada',
        successCount,
        failureCount,
        totalTokens: tokens.length,
        removedInvalidTokens: invalidTokens.length,
    };
}
//# sourceMappingURL=pushNotificationService.js.map