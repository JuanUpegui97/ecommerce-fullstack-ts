import type { Request, Response } from "express";
import { obtenerEstadisticasDashboardService, obtenerProductosAleatoriosService } from "../services/dashboard.service.js";


export const obtenerEstadisticasDashboardController = async (req: Request, res: Response) => {
    try {
        const estadisticas = await obtenerEstadisticasDashboardService();

        return res.status(200).json(estadisticas);

    } catch (error) {
        console.error("Error al obtener estadísticas:", error);

        return res.status(500).json({
            mensaje: "Error al obtener las estadísticas del dashboard"
        });
    }
};


export const obtenerProductosAleatoriosController = async (req: Request, res: Response) => {
    try {
        const productos = await obtenerProductosAleatoriosService();

        return res.status(200).json(productos);

    } catch (error) {
        console.error("Error al obtener productos aleatorios:", error);

        return res.status(500).json({
            mensaje: "Error al obtener los productos aleatorios"
        });
    }
};