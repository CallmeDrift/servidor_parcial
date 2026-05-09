import pool from '../config/database';
export async function createMessageRecord(input) {
    const sql = `INSERT INTO messages (titulo, cuerpo, id_remitente, id_destinatario, deliveries) VALUES (?, ?, ?, ?, ?)`;
    const [result] = await pool.query(sql, [
        input.titulo,
        input.cuerpo,
        input.idRemitente,
        input.idDestinatario,
        JSON.stringify([]),
    ]);
    return {
        id: result.insertId,
    };
}
export async function saveMessageDeliveries(messageId, deliveries) {
    await pool.query(`UPDATE messages SET deliveries = ? WHERE id = ?`, [JSON.stringify(deliveries), messageId]);
}
export async function getMessageById(messageId) {
    const [rows] = await pool.query(`SELECT * FROM messages WHERE id = ? LIMIT 1`, [messageId]);
    if (rows.length === 0) {
        return null;
    }
    return rows[0];
}
//# sourceMappingURL=MessageModel.js.map