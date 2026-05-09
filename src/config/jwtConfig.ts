import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'secretkey';
const JWT_EXPIRES_IN = '7d';

export type JwtPayload = {
	email: string;
};

export function generateToken(payload: JwtPayload) {
	return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token: string) {
	return jwt.verify(token, JWT_SECRET) as jwt.JwtPayload;
}

