import { Router } from 'express';
import { sendMessage } from '../controllers/messagesController';
import { authMiddleware } from '../middleware/authMiddleware';
const router = Router();
router.post('/send', authMiddleware, sendMessage);
export default router;
//# sourceMappingURL=messages.js.map