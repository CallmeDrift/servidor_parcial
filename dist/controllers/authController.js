import bcrypt from 'bcrypt';
import { createUser, findUserByEmail } from '../models/UserModel';
import { addToken } from '../models/TokenModel';
import { generateToken } from '../config/jwtConfig';
export async function register(req, res) {
    try {
        const { email, password, foto, nombre, nombreCompleto, telefono, cargo, tokenFCM } = req.body;
        if (!email || !password)
            return res.status(400).json({ message: 'email y password requeridos' });
        const nombreUsuario = nombreCompleto || nombre;
        const existing = await findUserByEmail(email);
        if (existing)
            return res.status(400).json({ message: 'Usuario ya existe' });
        const hashed = await bcrypt.hash(password, 10);
        await createUser({
            email,
            password: hashed,
            foto,
            nombre: nombreUsuario,
            telefono,
            cargo,
        });
        if (tokenFCM) {
            try {
                await addToken(tokenFCM, email);
            }
            catch (err) {
                console.warn(`Token FCM no guardado en registro: ${err.message}`);
                // No lanzamos error, solo advertencia; el usuario se crea igual
            }
        }
        const token = generateToken({ email });
        return res.status(201).json({ token, user: { email, foto, nombre: nombreUsuario, telefono, cargo } });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'error interno' });
    }
}
export async function login(req, res) {
    try {
        const { email, password, tokenFCM } = req.body;
        if (!email || !password)
            return res.status(400).json({ message: 'email y password requeridos' });
        const user = await findUserByEmail(email);
        if (!user)
            return res.status(401).json({ message: 'Credenciales inválidas' });
        if (!user.password)
            return res.status(401).json({ message: 'Credenciales inválidas' });
        const match = await bcrypt.compare(password, user.password);
        if (!match)
            return res.status(401).json({ message: 'Credenciales inválidas' });
        if (tokenFCM) {
            // Reasignar el token FCM al usuario actual (funciona aunque el token esté con otro usuario)
            await addToken(tokenFCM, email);
        }
        const token = generateToken({ email });
        return res.json({ token, user: { email, foto: user.foto, nombre: user.nombre, telefono: user.telefono, cargo: user.cargo } });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'error interno' });
    }
}
export async function googleLogin(req, res) {
    try {
        const { name, email, tokenFCM, foto } = req.body;
        if (!email || !name)
            return res.status(400).json({ message: 'name y email requeridos' });
        let user = await findUserByEmail(email);
        if (!user) {
            // Crear usuario social sin contraseña
            await createUser({
                email,
                password: null,
                nombre: name,
                foto: foto || null,
            });
            user = await findUserByEmail(email);
        }
        if (tokenFCM) {
            try {
                await addToken(tokenFCM, email);
            }
            catch (err) {
                console.warn(`Token FCM no guardado en login social: ${err.message}`);
            }
        }
        const token = generateToken({ email });
        return res.json({ token, user: { email, foto: user?.foto, nombre: user?.nombre, telefono: user?.telefono, cargo: user?.cargo } });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'error interno' });
    }
}
//# sourceMappingURL=authController.js.map