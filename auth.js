import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { db } from "./db.js";

const router = Router();

router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const [filas] = await db.query("SELECT * FROM usuarios WHERE email = ?", [email]);
    const usuario = filas[0];
    if (!usuario) return res.status(401).json({ error: "Email o clave incorrectos" });

    const ok = await bcrypt.compare(password, usuario.password);
    if (!ok) return res.status(401).json({ error: "Email o clave incorrectos" });

    const token = jwt.sign(
        { id: usuario.id, rol: usuario.rol },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    );
    res.status(200).json({ token });
});

export default router;