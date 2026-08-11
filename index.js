import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { dbConnection } from './src/db/connection.js';
import authRoutes from './src/routes/auth.routes.js';
import planRoutes from './src/routes/plan.routes.js';
import { rutaNoEncontrada, manejarErrores } from './src/middlewares/manejar-errores.js';

const app = express();

await dbConnection();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/planes', planRoutes);

app.use(rutaNoEncontrada);
app.use(manejarErrores);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`GuiaSanGil API corriendo en el puerto ${PORT}`);
});
