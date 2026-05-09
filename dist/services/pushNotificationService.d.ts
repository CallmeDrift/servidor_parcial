type SendPushInput = {
    recipientEmail: string;
    senderEmail: string;
    title: string;
    content: string;
};
export declare function sendPushToRecipient(input: SendPushInput): Promise<{
    ok: boolean;
    message: string;
    successCount: number;
    failureCount: number;
    totalTokens?: never;
    removedInvalidTokens?: never;
} | {
    ok: boolean;
    message: string;
    successCount: number;
    failureCount: number;
    totalTokens: number;
    removedInvalidTokens: number;
}>;
export {};
//# sourceMappingURL=pushNotificationService.d.ts.map