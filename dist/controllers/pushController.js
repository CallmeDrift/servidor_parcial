import { sendPushToRecipient } from '../services/pushNotificationService';
export async function sendPushNotification(req, res) {
    try {
        const recipientEmail = req.body.recipientEmail || req.body.emailDestinatario;
        const senderEmail = req.body.senderEmail || req.body.emailRemitente;
        const title = req.body.title || req.body.titulo;
        const content = req.body.content || req.body.contenido || req.body.mensaje;
        if (!recipientEmail || !senderEmail || !title || !content) {
            return res.status(400).json({
                message: 'recipientEmail, senderEmail, title y content son requeridos',
            });
        }
        const result = await sendPushToRecipient({
            recipientEmail,
            senderEmail,
            title,
            content,
        });
        if (!result.ok) {
            return res.status(404).json(result);
        }
        return res.status(200).json(result);
    }
    catch (error) {
        console.error('Error enviando push:', error);
        return res.status(500).json({
            ok: false,
            message: 'No se pudo enviar la notificación push',
        });
    }
}
//# sourceMappingURL=pushController.js.map