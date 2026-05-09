import { RowDataPacket } from 'mysql2';
import pool from '../config/database';

export type MessageDelivery = {
  token: string;
  success: boolean;
  error?: string | null;
  fcmResult?: Record<string, unknown> | null;
  timestamp: string;
};

export type MessageRecord = {
  id: number;
  titulo: string;
  cuerpo: string;
  id_remitente: string;
  id_destinatario: string;
  deliveries?: string | null;
};

export async function createMessageRecord(input: {
  titulo: string;
  cuerpo: string;
  idRemitente: string;
  idDestinatario: string;
}) {
  const sql = `INSERT INTO messages (titulo, cuerpo, id_remitente, id_destinatario, deliveries) VALUES (?, ?, ?, ?, ?)`;
  const [result] = await pool.query<any>(sql, [
    input.titulo,
    input.cuerpo,
    input.idRemitente,
    input.idDestinatario,
    JSON.stringify([]),
  ]);

  return {
    id: result.insertId as number,
  };
}

export async function saveMessageDeliveries(messageId: number, deliveries: MessageDelivery[]) {
  await pool.query(`UPDATE messages SET deliveries = ? WHERE id = ?`, [JSON.stringify(deliveries), messageId]);
}

export async function getMessageById(messageId: number): Promise<MessageRecord | null> {
  const [rows] = await pool.query<RowDataPacket[]>(`SELECT * FROM messages WHERE id = ? LIMIT 1`, [messageId]);
  if (rows.length === 0) {
    return null;
  }
  return rows[0] as MessageRecord;
}
