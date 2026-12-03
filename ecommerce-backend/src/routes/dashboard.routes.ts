import { Router } from "express";

import { obtenerEstadisticasDashboardController, obtenerProductosAleatoriosController } from "../controllers/dashboard.controller.js";

import { roleMiddleware } from "../middlewares/role.middleware.js";

const router = Router();

router.get("/dashboard/estadisticas", roleMiddleware("administrador"), obtenerEstadisticasDashboardController
);

router.get(
    "/dashboard/productos-aleatorios", roleMiddleware("administrador"), obtenerProductosAleatoriosController
);

export default router;