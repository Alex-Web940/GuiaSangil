export const rutaNoEncontrada = (req, res, next) => {
    res.status(404).json({
        msg: 'La ruta solicitada no existe'
    });
};

export const manejarErrores = (err, req, res, next) => {
    console.log(err);
    res.status(err.status || 500).json({
        msg: err.message || 'Hable con el WebMaster'
    });
};
