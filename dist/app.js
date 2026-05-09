import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import router from './routes/GeneralRouter';
import { initDB } from './config/database';
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));
app.use('/', router);
const PORT = process.env.PORT || 3000;
initDB()
    .then(() => {
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en puerto ${PORT}`);
    });
})
    .catch((err) => {
    console.error('Error inicializando la base de datos:', err);
    process.exit(1);
});
//# sourceMappingURL=app.js.map