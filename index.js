import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import "dotenv/config";
import authRouter from "./src/routes/auth.routes.js";
import productsRouter from "./src/routes/products.routes.js";

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("API REST de productos funcionando correctamente");
});

app.use("/api/products", productsRouter);
app.use("/auth", authRouter);

app.use((req, res) => {
  res.status(404).json({
    message: "Ruta no encontrada"
  });
});


const PORT = process.env.PORT || 3000;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

export default app;