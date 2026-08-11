import { Router } from 'express';
import { check } from 'express-validator';
import { crearPlan, listarPlanes, eliminarPlan } from '../controllers/plan.controller.js';
import { validarJWT } from '../middlewares/validar-jwt.js';
import { validarCampos } from '../middlewares/validar-campos.js';

const router = Router();

router.post('/', [
    validarJWT,
    check('tipoActividad', 'El tipo de actividad es obligatorio').not().isEmpty().trim(),
    check('presupuesto', 'El presupuesto debe ser un numero').optional().isNumeric(),
    check('tiempoDisponible', 'El tiempo disponible es obligatorio').not().isEmpty().trim(),
    check('nivelAdrenalina', 'El nivel de adrenalina es obligatorio').not().isEmpty().trim(),
    validarCampos
], crearPlan);

router.get('/', [
    validarJWT
], listarPlanes);

router.delete('/:id', [
    validarJWT,
    check('id', 'No es un ID valido').isMongoId(),
    validarCampos
], eliminarPlan);

export default router;
