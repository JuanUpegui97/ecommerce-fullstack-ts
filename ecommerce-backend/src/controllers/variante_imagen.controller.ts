import { Request, Response } from "express";

import { obtenerImagenesPorVarianteService, crearVarianteImagenService, subirImagenCloudinary, eliminarImagenVarianteService, } from "../services/variante_imagen.service.js";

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

            // 1. Subir imagen a Cloudinary
            const imagenUrl = await subirImagenCloudinary(archivo);

            // 2. Validar URL y public_id
            const data = crearVarianteImagenSchema.safeParse({
                url: imagenUrl.url,
                public_id: imagenUrl.public_id
            });

            if (!data.success) {
                return res.status(400).json({
                    mensaje: "Datos de imagen inválidos",
                    errores: data.error.flatten()
                });
            }

            // 3. Guardar imagen en PostgreSQL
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


export const eliminarVarianteImagenController = async (req: Request, res: Response) => {
    try {        

        const varianteId = Number(req.params.varianteId);
        const imagenId = Number(req.params.imagenId);
        const publicId = req.body.public_id;

        if (!Number.isInteger(imagenId) || imagenId <= 0) {
            return res.status(400).json({
                mensaje: "El ID de la imagen no es válido"
            });
        }

        if (!publicId) {
            return res.status(400).json({
                mensaje: "El public_id es requerido"
            });
        }

        const resultado = await eliminarImagenVarianteService(
            varianteId,
            imagenId,
            publicId,
        );

        if (!resultado) {
            return res.status(404).json({
                mensaje: "Imagen no encontrada"
            });
        }

        return res.status(200).json({
            mensaje: "Imagen eliminada correctamente"
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            mensaje: "Error al eliminar la imagen de la variante"
        });
    }
};