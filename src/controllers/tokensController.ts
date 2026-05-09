import { Request, Response } from 'express';
import { getTokensByEmail } from '../models/TokenModel';

export async function getTokensForEmail(req: Request, res: Response) {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'email es requerido' });
    }
    const tokens = await getTokensByEmail(email);
    return res.status(200).json({
      email,
      total: tokens.length,
      tokens,
    });
  } catch (error) {
    console.error('Error consultando tokens por email:', error);
    return res.status(500).json({ message: 'error interno' });
  }
}
