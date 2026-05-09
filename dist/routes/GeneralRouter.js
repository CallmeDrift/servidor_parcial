import { Router } from 'express';
import authRoutes from './auth';
import usersRoutes from './users';
import tokensRoutes from './tokens';
import messagesRoutes from './messages';
const router = Router();
router.get('/', (req, res) => {
    res.send('API funcionando');
});
router.use('/auth', authRoutes);
router.use('/users', usersRoutes);
router.use('/tokens', tokensRoutes);
router.use('/messages', messagesRoutes);
export default router;
//# sourceMappingURL=GeneralRouter.js.map