export interface User {
  email: string;
  password: string | null;
  foto: string;
  nombre: string;
  telefono: string;
  cargo: string;
  tokensFCM: string[];
}