import {
    obtenerVariantesPorProducto,
    crearVariante,
    actualizarVariante
} from "../repositories/variantes.repository.js";

import { ActualizarVarianteDTO, CrearVarianteDTO } from "../dto/variante.dto.js";

export const obtenerVariantesPorProductoService = async (
    productoId: number
) => {
    return await obtenerVariantesPorProducto(productoId);
};

export const crearVarianteService = async (
    productoId: number,
    data: CrearVarianteDTO
) => {
    return await crearVariante(productoId, data);
};

export const actualizarVarianteService = async (
    varianteId: number,
    data: ActualizarVarianteDTO
) => {
    return await actualizarVariante(varianteId, data);
};