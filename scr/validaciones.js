// Validaciones de productos (middlewares).
// Si algo falta responden 400; si todo está bien llaman a next().

// POST /productos -> nombre y precio obligatorios
export function validarCrear(req, res, next) {
    const { nombre, precio } = req.body ?? {};
    if (!nombre || precio === undefined) {
        return res.status(400).json({ error: "Faltan datos: nombre y precio son obligatorios" });
    }
    next();
}

// PUT /productos/:id -> nombre, precio y stock obligatorios
export function validarReemplazo(req, res, next) {
    const { nombre, precio, stock } = req.body ?? {};
    if (!nombre || precio === undefined || stock === undefined) {
        return res.status(400).json({ error: "Faltan datos: nombre, precio y stock son obligatorios" });
    }
    next();
}

// PATCH /productos/:id -> al menos un campo
export function validarParcial(req, res, next) {
    const { nombre, precio, stock } = req.body ?? {};
    if (nombre === undefined && precio === undefined && stock === undefined) {
        return res.status(400).json({ error: "Envía al menos un campo: nombre, precio o stock" });
    }
    next();
}