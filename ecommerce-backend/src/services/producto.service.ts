import {
    obtenerProductos,
    crearProducto,
    actualizarProducto,
    obtenerProductosPorTipo
} from "../repositories/productos.repository.js";

import { ActualizarProductoDTO, CrearProductoDTO, } from "../dto/producto.dto.js";

export const obtenerProductosService = async () => {
    return await obtenerProductos();
};

export const crearProductoService = async (
    data: CrearProductoDTO
) => {
    return await crearProducto(data);
};

export const actualizarProductoService = async (id: number, data: ActualizarProductoDTO) => {
    return await actualizarProducto(id, data);
}

export const  obtenerProductosPorTipoService = async (tipoProductoId: number) => {
  return await obtenerProductosPorTipo(tipoProductoId)
};