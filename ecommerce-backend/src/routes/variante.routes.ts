import { Router } from "express";

import { obtenerVariantesPorProductoController, crearVarianteController, actualizarVarianteController } from "../controllers/variante.controller.js";
import { roleMiddleware } from "../middlewares/role.middleware.js";

const router = Router();

router.get("/productos/:productoId/variantes", roleMiddleware("cliente", "administrador"), obtenerVariantesPorProductoController);

router.post("/productos/:productoId/variantes", roleMiddleware("administrador"), crearVarianteController);

router.put("/variantes/:varianteId", roleMiddleware("administrador"), actualizarVarianteController);

export default router;