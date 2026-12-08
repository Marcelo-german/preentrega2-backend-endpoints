// 1. Importamos Express y el router de servicios
import express from "express";
import servicesRouter from "./routes/services.router.js";

// 2. Creamos la aplicación
const app = express();

// 3. Middleware para leer JSON en el body (va antes de las rutas)
app.use(express.json());

// 4. Conectamos el router de servicios con su prefijo
app.use("/api/services", servicesRouter);

// 5. Si la ruta no existe, respondemos 404
app.use((req, res) => {
  res.status(404).json({ status: "error", message: "Ruta no encontrada" });
});

// 6. Manejador de errores: usa el status del error (400, 404) o 500 por defecto
app.use((err, req, res, next) => {
  // 6.1 err.status viene de nuestros errores (400, 404) o de Express (ej: JSON mal escrito = 400)
  const status = err.status ?? 500;
  if (status === 500) console.error(err);
  res.status(status).json({
    status: "error",
    message: status === 500 ? "Error interno del servidor" : err.message,
  });
});

// 7. Exportamos la app para que server.js la encienda
export default app;
