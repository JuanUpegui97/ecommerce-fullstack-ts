import { Request, Response } from "express";

import { obtenerVariantesPorProductoService, crearVarianteService, actualizarVarianteService } from "../services/variante.service.js";

import { crearVarianteSchema } from "../schemas/variante.schema.js";

export const obtenerVariantesPorProductoController = async (req: Request, res: Response) => {
    try {
        const productoId = Number(req.params.productoId);

        if (!Number.isInteger(productoId) || productoId <= 0) {
            return res.status(400).json({
                mensaje: "ID de producto inválido"
            });
        }

        const variantes = await obtenerVariantesPorProductoService(
            productoId
        );

        return res.status(200).json(variantes);

    } catch (error) {
        return res.status(500).json({
            mensaje: "Error al obtener las variantes"
        });
    }
};

export const crearVarianteController = async (req: Request, res: Response) => {
    try {
        const productoId = Number(req.params.productoId);

        if (!Number.isInteger(productoId) || productoId <= 0) {
            return res.status(400).json({
                mensaje: "ID de producto inválido"
            });
        }

        const data = crearVarianteSchema.safeParse(req.body);

        if (!data.success) {
            return res.status(400).json({
                mensaje: "Datos inválidos",
                errores: data.error.flatten()
            });
        }

        const variante = await crearVarianteService(
            productoId,
            data.data
        );

        return res.status(201).json(variante);

    } catch (error) {
        console.error("Error al crear la variante:", error);

        if (error instanceof Error) {
            if (
                error.message === "Producto no encontrado" ||
                error.message === "Una o varias características no pertenecen al tipo de producto" ||
                error.message === "No se pueden repetir características del mismo atributo"
            ) {
                return res.status(400).json({
                    mensaje: error.message
                });
            }
        }

        return res.status(500).json({
            mensaje: "Error interno al crear la variante"
        });
    }
};

export const actualizarVarianteController = async (req: Request, res: Response) => {
    try {
        const varianteId = Number(req.params.varianteId);

        console.log("varianteId recibido:", varianteId);

        if (!Number.isInteger(varianteId) || varianteId <= 0) {
            return res.status(400).json({
                mensaje: "ID de variante inválido"
            });
        }

        const data = crearVarianteSchema.safeParse(req.body);

        if (!data.success) {
            return res.status(400).json({
                mensaje: "Datos inválidos",
                errores: data.error.flatten()
            });
        }

        const variante = await actualizarVarianteService(
            varianteId,
            data.data
        );

        return res.status(200).json(variante);

    } catch (error) {
        console.error("Error al actualizar la variante:", error);

        if (error instanceof Error) {
            if (
                error.message === "Variante no encontrada" ||
                error.message === "Una o varias características no pertenecen al tipo de producto" ||
                error.message === "No se pueden repetir características del mismo atributo"
            ) {
                return res.status(400).json({
                    mensaje: error.message
                });
            }
        }

        return res.status(500).json({
            mensaje: "Error interno al actualizar la variante"
        });
    }
};