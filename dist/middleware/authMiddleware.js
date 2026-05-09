import { verifyToken } from '../config/jwtConfig';
export function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Token requerido' });
    }
    const token = authHeader.slice(7);
    try {
        const payload = verifyToken(token);
        req.user = {
            id: payload.email,
            email: payload.email,
        };
        return next();
    }
    catch {
        return res.status(401).json({ message: 'Token inválido' });
    }
}
//# sourceMappingURL=authMiddleware.js.map