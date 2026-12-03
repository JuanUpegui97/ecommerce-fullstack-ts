import { Request, Response } from "express";

import { obtenerImagenesPorVarianteService, crearVarianteImagenService, subirImagenCloudinary } from "../services/variante_imagen.service.js";

import { crearVarianteImagenSchema } from "../schemas/variante_imagen.schema.js";

export const obtenerImagenesPorVarianteController = async (req: Request, res: Response) => {
    try {
        const varianteId = Number(req.params.varianteId);

        const imagenes = await obtenerImagenesPorVarianteService(varianteId);

        return res.status(200).json(imagenes);

    } catch (error) {
        return res.status(500).json({
            mensaje: "Error al obtener las imágenes"
        });
    }
};

export const crearVarianteImagenController = async (req: Request, res: Response) => {
    try {
        const varianteId = Number(req.params.varianteId);

        console.log("varianteId:", varianteId);

        const archivos = req.files as Express.Multer.File[];

        console.log("Archivos recibidos:", archivos);

        if (!archivos || archivos.length === 0) {
            return res.status(400).json({
                mensaje: "Debes enviar al menos una imagen"
            });
        }

        const imagenesCreadas = [];

        for (const archivo of archivos) {
            console.log("Imagen recibida:", archivo.originalname);

            const imagenUrl = await subirImagenCloudinary(archivo);

            const data = crearVarianteImagenSchema.safeParse({
                url: imagenUrl
            });

            if (!data.success) {
                return res.status(400).json({
                    mensaje: "URL inválida",
                    errores: data.error.flatten()
                });
            }

            const varianteImagen = await crearVarianteImagenService(
                varianteId,
                data.data
            );

            imagenesCreadas.push(varianteImagen);
        }

        return res.status(201).json({
            mensaje: "Imágenes asociadas correctamente a la variante",
            imagenes: imagenesCreadas
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            mensaje: "Error al crear imágenes de la variante"
        });
    }
};