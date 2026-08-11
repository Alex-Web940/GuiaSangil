import mongoose from 'mongoose';

export const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Base de datos conectada correctamente');
    } catch (error) {
        console.log(error);
        throw new Error('Error al conectar la base de datos');
    }
};
