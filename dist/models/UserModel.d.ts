export type UserRecord = {
    email: string;
    password?: string | null;
    nombre?: string | null;
    telefono?: string | null;
    cargo?: string | null;
    foto?: string | null;
};
export declare function createUser(user: UserRecord): Promise<void>;
export declare function findUserByEmail(email: string): Promise<UserRecord | null>;
export declare function getAllUsers(): Promise<Pick<UserRecord, "email" | "foto" | "nombre" | "telefono" | "cargo">[]>;
//# sourceMappingURL=UserModel.d.ts.map