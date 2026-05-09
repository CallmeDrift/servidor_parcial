import { Router } from 'express';
import { getAllUsers } from '../models/UserModel';
const router = Router();
router.get('/', async (req, res) => {
    try {
        const users = await getAllUsers();
        return res.json(users);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'error interno' });
    }
});
export default router;
//# sourceMappingURL=users.js.map