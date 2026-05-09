import jwt from 'jsonwebtoken';
export type JwtPayload = {
    email: string;
};
export declare function generateToken(payload: JwtPayload): string;
export declare function verifyToken(token: string): jwt.JwtPayload;
//# sourceMappingURL=jwtConfig.d.ts.map