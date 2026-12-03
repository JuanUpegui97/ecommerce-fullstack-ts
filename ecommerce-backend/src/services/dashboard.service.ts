import { obtenerEstadisticasDashboard, obtenerProductosAleatorios } from "../repositories/dashboard.repository.js";


export const obtenerEstadisticasDashboardService = async () => {
    return await obtenerEstadisticasDashboard();
}

export const obtenerProductosAleatoriosService = async () => {
    return await obtenerProductosAleatorios();
}