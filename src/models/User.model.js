import { Schema, model } from 'mongoose';

const UserSchema = new Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio']
    },
    correo: {
        type: String,
        required: [true, 'El correo es obligatorio'],
        unique: true
    },
    password: {
        type: String,
        required: [true, 'El password es obligatorio']
    },
    intereses: {
        type: [String],
        enum: ['aventura', 'naturaleza', 'gastronomia', 'cultura'],
        default: []
    },
    presupuesto: {
        type: Number,
        default: 0
    },
    estado: {
        type: Boolean,
        default: true
    }
});

export default model('User', UserSchema);
