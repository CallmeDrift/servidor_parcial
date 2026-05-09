export type MessageDelivery = {
    token: string;
    success: boolean;
    error?: string | null;
    fcmResult?: Record<string, unknown> | null;
    timestamp: string;
};
export type MessageRecord = {
    id: number;
    titulo: string;
    cuerpo: string;
    id_remitente: string;
    id_destinatario: string;
    deliveries?: string | null;
};
export declare function createMessageRecord(input: {
    titulo: string;
    cuerpo: string;
    idRemitente: string;
    idDestinatario: string;
}): Promise<{
    id: number;
}>;
export declare function saveMessageDeliveries(messageId: number, deliveries: MessageDelivery[]): Promise<void>;
export declare function getMessageById(messageId: number): Promise<MessageRecord | null>;
//# sourceMappingURL=MessageModel.d.ts.map