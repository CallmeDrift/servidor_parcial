import { MessageDelivery } from '../models/MessageModel';
type SendMessageInput = {
    titulo: string;
    cuerpo: string;
    idDestinatario: string;
    idRemitente: string;
    senderEmail?: string;
    extra?: Record<string, unknown>;
};
export declare function sendMessageWithPush(input: SendMessageInput): Promise<{
    messageId: number;
    results: never[];
    note: string;
} | {
    messageId: number;
    results: MessageDelivery[];
    note?: never;
}>;
export {};
//# sourceMappingURL=messagePushService.d.ts.map