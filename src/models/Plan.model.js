import { Schema, model } from 'mongoose';

const PlanSchema = new Schema({
    consulta: {
        tipoActividad: { type: String, required: true },
        presupuesto: { type: Number },
        tiempoDisponible: { type: String, required: true },
        nivelAdrenalina: { type: String, required: true }
    },
    respuesta: {
        type: String,
        required: true
    },
    fecha: {
        type: Date,
        default: Date.now
    },
    usuario: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
});

export default model('Plan', PlanSchema);
