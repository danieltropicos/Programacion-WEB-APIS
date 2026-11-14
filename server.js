import express from "express";
import "dotenv/config";
import { db } from "./db.js";
import authRouter from "./auth.js";
const app = express();
app.use(express.json());
app.use("/auth", authRouter);
app.set("json spaces", 2);



app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});
// OBTENER TODOS
app.get("/productos", async (req, res) => {
  try {
    const [productos] = await db.query("SELECT * FROM productos WHERE activo = 1");
    res.json(productos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener los productos" });
  }
});
// OBTENER POR ID
app.get("/productos/:id", async (req, res) => {
  try {
    const [filas] = await db.query(
      "SELECT * FROM productos WHERE id = ? AND activo = 1",
      [req.params.id]
    );

    if (filas.length === 0) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json(filas[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener el producto" });
  }
});
// CREARLO
app.post("/productos", async (req, res) => {
    try {
        const { nombre, precio } = req.body;
        if (!nombre || precio === undefined) {
            return res.status(400).json({ error: "Faltan datos: nombre y precio son obligatorios" });
        }

        const [resultado] = await db.query(
            "INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, 0)",
            [nombre, precio]
        );

        const nuevo = { id: resultado.insertId, nombre, precio, stock: 0 };
        res.status(201).json(nuevo);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al crear el producto" });
    }
});

// REEMPLAZAR
app.put("/productos/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { nombre, precio, stock } = req.body;

        if (!nombre || precio === undefined || stock === undefined) {
            return res.status(400).json({ error: "Faltan datos: nombre, precio y stock son obligatorios" });
        }

        const [resultado] = await db.query(
            "UPDATE productos SET nombre = ?, precio = ?, stock = ? WHERE id = ?",
            [nombre, precio, stock, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ error: "No existe" });
        }

        res.status(200).json({ id, nombre, precio, stock });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al actualizar el producto" });
    }
});

// PATCH 
app.patch("/productos/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { nombre, precio, stock } = req.body;

        const campos = [];
        const valores = [];

        if (nombre !== undefined) { campos.push("nombre = ?"); valores.push(nombre); }
        if (precio !== undefined) { campos.push("precio = ?"); valores.push(precio); }
        if (stock !== undefined)  { campos.push("stock = ?");  valores.push(stock); }

        if (campos.length === 0) {
            return res.status(400).json({ error: "Envía al menos un campo: nombre, precio o stock" });
        }

        console.log(`UPDATE productos SET ${campos.join(", ")} WHERE id = ?`);


        const [resultado] = await db.query(
            `UPDATE productos SET ${campos.join(", ")} WHERE id = ?`,
            [...valores, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ error: "No existe" });
        }

        // Devolver el producto ya actualizado
        const [filas] = await db.query("SELECT * FROM productos WHERE id = ?", [id]);
        res.status(200).json(filas[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al actualizar el producto" });
    }
});

// DELETE 
app.delete("/productos/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        const [resultado] = await db.query("DELETE FROM productos WHERE id = ?", [id]);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ error: "No existe" });
        }

        

        res.status(204).end();
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al eliminar el producto" });
    }
});



app.listen(3002, () => console.log("Servidor R LOCALHOST"));