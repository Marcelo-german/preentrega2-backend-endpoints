// 1. Importamos Router de Express y el ServiceManager
import { Router } from "express";
import ServiceManager from "../managers/ServiceManager.js";

// 2. Creamos el router y una instancia del manager
const router = Router();
const manager = new ServiceManager();

// 3. GET /api/services → todos los servicios, con filtros opcionales por query params
router.get("/", async (req, res) => {
  // 3.1 Leemos los filtros desde req.query (ej: ?category=salud&available=true)
  const { category, available } = req.query;
  const filters = {};

  // 3.2 category: si viene, la pasamos tal cual
  if (category !== undefined) filters.category = category;

  // 3.3 available: en la URL llega como texto, así que lo pasamos a boolean
  if (available !== undefined) {
    if (available !== "true" && available !== "false") {
      return res
        .status(400)
        .json({ status: "error", message: "available debe ser true o false" });
    }
    filters.available = available === "true";
  }

  const services = await manager.getServices(filters);
  res.status(200).json({ status: "success", payload: services });
});

// 4. GET /api/services/:sid → un servicio por id (req.params)
router.get("/:sid", async (req, res) => {
  const { sid } = req.params;
  const service = await manager.getServiceById(sid);
  res.status(200).json({ status: "success", payload: service });
});

// 5. POST /api/services → crea un servicio con los datos de req.body (el id se genera solo)
router.post("/", async (req, res) => {
  const newService = await manager.addService(req.body);
  res.status(201).json({ status: "success", payload: newService });
});

// 6. PUT /api/services/:sid → actualiza con req.body, sin cambiar el id
router.put("/:sid", async (req, res) => {
  const { sid } = req.params;
  const updated = await manager.updateService(sid, req.body);
  res.status(200).json({ status: "success", payload: updated });
});

// 7. DELETE /api/services/:sid → elimina un servicio por id
router.delete("/:sid", async (req, res) => {
  const { sid } = req.params;
  const deleted = await manager.deleteService(sid);
  res.status(200).json({ status: "success", payload: deleted });
});

// 8. Exportamos el router para usarlo en app.js
export default router;
