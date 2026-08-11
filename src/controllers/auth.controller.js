import bcryptjs from 'bcryptjs';
import User from '../models/User.model.js';
import { generarJWT } from '../middlewares/validar-jwt.js';

export const register = async (req, res) => {
    const { nombre, correo, password } = req.body;

    try {
        const user = new User({ nombre, correo });

        const salt = bcryptjs.genSaltSync();
        user.password = bcryptjs.hashSync(password, salt);

        await user.save();

        res.status(201).json({
            usuario: {
                id: user._id,
                nombre: user.nombre,
                correo: user.correo
            }
        });

    } catch (error) {
        res.status(500).json({
            msg: 'Hable con el WebMaster'
        });
    }
};

export const login = async (req, res) => {
    const { correo, password } = req.body;

    try {
        const user = await User.findOne({ correo });

        if (!user) {
            return res.status(401).json({
                msg: 'Correo / Password no son correctos'
            });
        }

        if (user.estado === false) {
            return res.status(401).json({
                msg: 'Usuario inactivo'
            });
        }

        const validPassword = bcryptjs.compareSync(password, user.password);

        if (!validPassword) {
            return res.status(401).json({
                msg: 'Correo / Password no son correctos'
            });
        }

        const token = await generarJWT(user.id);

        res.json({
            usuario: {
                id: user._id,
                nombre: user.nombre,
                correo: user.correo,
                intereses: user.intereses,
                presupuesto: user.presupuesto
            },
            token
        });

    } catch (error) {
        res.status(500).json({
            msg: 'Hable con el WebMaster'
        });
    }
};

export const actualizarPerfil = async (req, res) => {
    const { intereses, presupuesto } = req.body;

    try {
        const user = await User.findByIdAndUpdate(
            req.usuario._id,
            { intereses, presupuesto },
            { new: true }
        );

        res.json({
            usuario: {
                id: user._id,
                nombre: user.nombre,
                correo: user.correo,
                intereses: user.intereses,
                presupuesto: user.presupuesto
            }
        });

    } catch (error) {
        res.status(500).json({
            msg: 'Hable con el WebMaster'
        });
    }
};
