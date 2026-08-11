import Plan from '../models/Plan.model.js';
import { generarRecomendacion } from '../services/gemini.service.js';

export const crearPlan = async (req, res) => {
    const { tipoActividad, presupuesto, tiempoDisponible, nivelAdrenalina } = req.body;

    try {
        const respuesta = await generarRecomendacion({
            consulta: { tipoActividad, presupuesto, tiempoDisponible, nivelAdrenalina },
            perfil: {
                intereses: req.usuario.intereses,
                presupuesto: req.usuario.presupuesto
            }
        });

        const plan = new Plan({
            consulta: { tipoActividad, presupuesto, tiempoDisponible, nivelAdrenalina },
            respuesta,
            usuario: req.usuario._id
        });

        await plan.save();

        res.status(201).json({ plan });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            msg: 'No se pudo generar la recomendacion turistica'
        });
    }
};

export const listarPlanes = async (req, res) => {
    try {
        const planes = await Plan.find({ usuario: req.usuario._id }).sort({ fecha: -1 });
        res.json({ planes });

    } catch (error) {
        res.status(500).json({
            msg: 'Hable con el WebMaster'
        });
    }
};

export const eliminarPlan = async (req, res) => {
    const { id } = req.params;

    try {
        const plan = await Plan.findById(id);

        if (!plan) {
            return res.status(404).json({
                msg: 'El plan no existe'
            });
        }

        if (plan.usuario.toString() !== req.usuario._id.toString()) {
            return res.status(403).json({
                msg: 'No tiene permiso para eliminar este plan'
            });
        }

        await Plan.findByIdAndDelete(id);

        res.json({
            msg: 'Plan eliminado correctamente'
        });

    } catch (error) {
        res.status(500).json({
            msg: 'Hable con el WebMaster'
        });
    }
};
