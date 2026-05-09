import pool from '../config/database';
export async function createUser(user) {
    const sql = `INSERT INTO users (email, password, nombre, telefono, cargo, foto) VALUES (?, ?, ?, ?, ?, ?)`;
    await pool.query(sql, [
        user.email,
        user.password ?? null,
        user.nombre || null,
        user.telefono || null,
        user.cargo || null,
        user.foto || null,
    ]);
}
export async function findUserByEmail(email) {
    const [rows] = await pool.query(`SELECT * FROM users WHERE email = ?`, [email]);
    if (rows.length === 0)
        return null;
    return rows[0];
}
export async function getAllUsers() {
    const [rows] = await pool.query(`SELECT email, foto, nombre, telefono, cargo FROM users`);
    return rows;
}
//# sourceMappingURL=UserModel.js.map