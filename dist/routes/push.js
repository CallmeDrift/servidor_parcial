import { Router } from 'express';
import { sendPushNotification } from '../controllers/pushController';
const router = Router();
router.post('/send', sendPushNotification);
export default router;
//# sourceMappingURL=push.js.map