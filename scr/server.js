import express from "express";
import "dotenv/config";
import authRouter from "./routes/auth.routes.js";
import productosRouter from "./routes/productos.routes.js";

const app = express();
app.use(express.json());
app.use("/auth", authRouter);
app.set("json spaces", 2);

app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

app.use("/productos", productosRouter);

app.listen(3002, () => console.log("Servidor R LOCALHOST"));