import pool from '../config/database';
export async function addToken(token, userEmail) {
    // Verificar si el token ya existe
    const [existing] = await pool.query(`SELECT user_email FROM tokens WHERE token = ? LIMIT 1`, [token]);
    if (existing.length > 0) {
        const existingEmail = existing[0].user_email;
        // Si el token existe para el mismo usuario, no hacer nada
        if (existingEmail === userEmail) {
            return;
        }
        // Si el token existe para otro usuario, reasignarlo al nuevo usuario
        await pool.query(`UPDATE tokens SET user_email = ? WHERE token = ?`, [userEmail, token]);
    }
    else {
        // Solo insertar si es nuevo
        const sql = `INSERT INTO tokens (token, user_email) VALUES (?, ?)`;
        await pool.query(sql, [token, userEmail]);
    }
}
export async function getTokensByEmail(userEmail) {
    const [rows] = await pool.query(`SELECT token FROM tokens WHERE user_email = ?`, [userEmail]);
    return rows.map(r => r.token);
}
export async function deleteToken(token) {
    await pool.query(`DELETE FROM tokens WHERE token = ?`, [token]);
}
//# sourceMappingURL=TokenModel.js.map