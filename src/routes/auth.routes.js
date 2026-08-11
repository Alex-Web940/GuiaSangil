import { Router } from 'express';
import { check } from 'express-validator';
import { register, login, actualizarPerfil } from '../controllers/auth.controller.js';
import { validarCampos } from '../middlewares/validar-campos.js';
import { validarJWT } from '../middlewares/validar-jwt.js';
import User from '../models/User.model.js';

const router = Router();

router.post('/register', [
    check('nombre', 'El nombre es obligatorio').not().isEmpty().trim(),
    check('correo', 'El correo no es valido').isEmail().normalizeEmail(),
    check('correo').custom(async (correo = '') => {
        const existeCorreo = await User.findOne({ correo });
        if (existeCorreo) {
            throw new Error(`El correo ${correo} ya esta registrado`);
        }
    }),
    check('password', 'El password debe tener minimo 8 caracteres, una mayuscula y un numero')
        .isLength({ min: 8 })
        .matches(/^(?=.*[A-Z])(?=.*\d).+$/),
    validarCampos
], register);

router.post('/login', [
    check('correo', 'El correo no es valido').isEmail().normalizeEmail(),
    check('password', 'El password es obligatorio').not().isEmpty(),
    validarCampos
], login);

router.put('/profile', [
    validarJWT,
    check('intereses', 'Los intereses deben ser una lista').optional().isArray(),
    check('intereses.*', 'Interes no permitido').isIn(['aventura', 'naturaleza', 'gastronomia', 'cultura']),
    check('presupuesto', 'El presupuesto debe ser un numero').optional().isNumeric(),
    validarCampos
], actualizarPerfil);

export default router;
