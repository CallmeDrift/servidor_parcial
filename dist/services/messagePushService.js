import { getMessaging } from '../config/firebase';
import { getTokensByEmail, deleteToken } from '../models/TokenModel';
import { createMessageRecord, saveMessageDeliveries } from '../models/MessageModel';
export async function sendMessageWithPush(input) {
    const message = await createMessageRecord({
        titulo: input.titulo,
        cuerpo: input.cuerpo,
        idRemitente: input.idRemitente,
        idDestinatario: input.idDestinatario,
    });
    const tokens = await getTokensByEmail(input.idDestinatario);
    if (!tokens.length) {
        await saveMessageDeliveries(message.id, []);
        return {
            messageId: message.id,
            results: [],
            note: 'el destinatario no tiene tokens registrados',
        };
    }
    const messaging = getMessaging();
    const deliveries = [];
    for (const token of tokens) {
        try {
            const result = await messaging.send({
                token,
                notification: {
                    title: input.titulo,
                    body: input.cuerpo,
                },
                data: {
                    messageId: String(message.id),
                    senderId: String(input.idRemitente),
                    senderEmail: input.senderEmail || '',
                    recipientId: String(input.idDestinatario),
                    deviceToken: token,
                    title: input.titulo,
                    body: input.cuerpo,
                    click_action: 'FLUTTER_NOTIFICATION_CLICK',
                    ...(input.extra ? Object.fromEntries(Object.entries(input.extra).map(([key, value]) => [key, String(value)])) : {}),
                },
                android: {
                    notification: {
                        channelId: 'default',
                    },
                },
            });
            deliveries.push({
                token,
                success: true,
                error: null,
                fcmResult: { messageId: result },
                timestamp: new Date().toISOString(),
            });
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'FCM error';
            deliveries.push({
                token,
                success: false,
                error: errorMessage,
                fcmResult: null,
                timestamp: new Date().toISOString(),
            });
        }
    }
    const invalidTokens = deliveries
        .filter((delivery) => !delivery.success)
        .filter((delivery) => {
        const errorText = delivery.error || '';
        return (errorText.includes('registration-token-not-registered') ||
            errorText.includes('invalid-registration-token'));
    })
        .map((delivery) => delivery.token);
    if (invalidTokens.length > 0) {
        await Promise.all(invalidTokens.map((token) => deleteToken(token)));
    }
    await saveMessageDeliveries(message.id, deliveries);
    return {
        messageId: message.id,
        results: deliveries,
    };
}
//# sourceMappingURL=messagePushService.js.map