import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'parcial_ali',
    waitForConnections: true,
    connectionLimit: 10,
});
export async function initDB() {
    const createUsersTable = `
    CREATE TABLE IF NOT EXISTS users (
      email VARCHAR(255) PRIMARY KEY,
      password VARCHAR(255),
      foto LONGTEXT,
      nombre VARCHAR(255),
      telefono VARCHAR(100),
      cargo VARCHAR(100)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `;
    await pool.query(createUsersTable);
    // Create tokens table to store FCM tokens per device
    const createTokensTable = `
    CREATE TABLE IF NOT EXISTS tokens (
      token VARCHAR(512) PRIMARY KEY,
      user_email VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_email) REFERENCES users(email) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `;
    await pool.query(createTokensTable);
    const createMessagesTable = `
    CREATE TABLE IF NOT EXISTS messages (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      titulo VARCHAR(255) NOT NULL,
      cuerpo TEXT NOT NULL,
      id_remitente VARCHAR(255) NOT NULL,
      id_destinatario VARCHAR(255) NOT NULL,
      deliveries LONGTEXT,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `;
    await pool.query(createMessagesTable);
}
export default pool;
//# sourceMappingURL=database.js.map