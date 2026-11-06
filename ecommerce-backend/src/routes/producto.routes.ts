import { Router } from "express";

import { obtenerProductosController, crearProductoController, obtenerProductosPorTipoController } from "../controllers/producto.controller.js";
import { roleMiddleware } from "../middlewares/role.middleware.js";

const router = Router();

router.get("/productos",roleMiddleware("cliente","administrador"), obtenerProductosController);

router.post("/productos", roleMiddleware("administrador"), crearProductoController);

router.get( "/productos/tipo/:tipoProductoId", roleMiddleware("cliente","administrador"), obtenerProductosPorTipoController);

export default router;