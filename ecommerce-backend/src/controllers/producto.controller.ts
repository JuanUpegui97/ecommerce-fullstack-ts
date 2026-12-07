import { Request, Response } from "express";

import { obtenerProductosService, crearProductoService, obtenerProductosPorTipoService, actualizarProductoService } from "../services/producto.service.js";

import { actualizarProductoSchema, crearProductoSchema, obtenerProductosPorTipoSchema } from "../schemas/producto.schema.js";

export const obtenerProductosController = async (req: Request, res: Response
) => {
    try {
        const productos = await obtenerProductosService();

        return res.status(200).json(productos);

    } catch (error) {
        return res.status(500).json({
            mensaje: "Error al obtener los productos"
        });
    }
};

export const crearProductoController = async (req: Request, res: Response
) => {
    try {
        const data = crearProductoSchema.safeParse(req.body);

        if (!data.success) {
            return res.status(400).json({
                mensaje: "Datos inválidos",
                errores: data.error.flatten()
            });
        }

        const producto = await crearProductoService(data.data);

        return res.status(201).json(producto);

    } catch (error) {
        return res.status(500).json({
            mensaje: "Error al crear el producto"
        });
    }
};

export const actualizarProductoController = async (req: Request, res: Response) => {
    try {
        const id = parseInt(String(req.params.id), 10);
        const data = actualizarProductoSchema.safeParse(req.body);

        if (!data.success) {
            return res.status(400).json({
                mensaje: "Datos inválidos",
                errores: data.error.flatten()
            });
        }

        const productoActualizado = await actualizarProductoService(id, data.data);

        if (!productoActualizado) {
            return res.status(404).json({
                mensaje: "Producto no encontrado"
            });
        }

        return res.status(200).json(productoActualizado);

    } catch (error) {
        return res.status(500).json({
            mensaje: "Error al actualizar el producto"
        });
    }
};

export const obtenerProductosPorTipoController = async (req: Request, res: Response) => {
    try {

        const data = obtenerProductosPorTipoSchema.safeParse(req.params);

        if (!data.success) {
            return res.status(400).json({
                mensaje: "Datos inválidos",
                errores: data.error.flatten()
            });
        }

        const productos = await obtenerProductosPorTipoService(data.data.tipoProductoId);

        return res.status(200).json(productos);
        
    } catch (error) {
        return res.status(500).json({
            mensaje: "Error al obetener los productos"
        });
    }
};
