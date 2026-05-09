import { Router } from 'express';
import { getTokensForEmail } from '../controllers/tokensController';
const router = Router();
router.post('/by-email', getTokensForEmail);
export default router;
//# sourceMappingURL=tokens.js.map