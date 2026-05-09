import { sendMessageWithPush } from '../services/messagePushService';
export async function sendMessage(req, res) {
    try {
        const { titulo, cuerpo, id_destinatario, extra } = req.body;
        const idRemitente = req.user?.id;
        const senderEmail = req.user?.email;
        if (!idRemitente || !senderEmail) {
            return res.status(401).json({ message: 'No autenticado' });
        }
        if (!titulo || !cuerpo || !id_destinatario) {
            return res.status(400).json({ message: 'titulo, cuerpo e id_destinatario son requeridos' });
        }
        if (String(titulo).length > 120 || String(cuerpo).length > 2000) {
            return res.status(400).json({ message: 'titulo o cuerpo exceden el tamaño permitido' });
        }
        const result = await sendMessageWithPush({
            titulo: String(titulo).trim(),
            cuerpo: String(cuerpo).trim(),
            idDestinatario: String(id_destinatario),
            idRemitente: String(idRemitente),
            senderEmail,
            extra: extra && typeof extra === 'object' ? extra : undefined,
        });
        return res.status(200).json(result);
    }
    catch (error) {
        console.error('Error en POST /messages/send:', error);
        return res.status(500).json({ message: 'No se pudo enviar el mensaje' });
    }
}
//# sourceMappingURL=messagesController.js.map