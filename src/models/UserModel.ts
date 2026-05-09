import { RowDataPacket } from 'mysql2';
import pool from '../config/database';

export type UserRecord = {
  email: string;
  password?: string | null;
  nombre?: string | null;
  telefono?: string | null;
  cargo?: string | null;
  foto?: string | null;
};

export async function createUser(user: UserRecord) {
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

export async function findUserByEmail(email: string): Promise<UserRecord | null> {
  const [rows] = await pool.query<RowDataPacket[]>(`SELECT * FROM users WHERE email = ?`, [email]);
  if (rows.length === 0) return null;
  return rows[0] as UserRecord;
}

export async function getAllUsers() {
  const [rows] = await pool.query<RowDataPacket[]>(`SELECT email, foto, nombre, telefono, cargo FROM users`);
  return rows as Array<Pick<UserRecord, 'email' | 'foto' | 'nombre' | 'telefono' | 'cargo'>>;
}