import { obtenerImagenesPorVariante, crearVarianteImagen, eliminarVarianteImagen } from "../repositories/variante_imagenes.repository.js";

import { CrearVarianteImagenDTO } from "../dto/variante_imagen.dto.js";

import cloudinary from "../config/cloudinary.js";


export const obtenerImagenesPorVarianteService = async (varianteId: number) => {
    return await obtenerImagenesPorVariante(varianteId);
};

export const crearVarianteImagenService = async (varianteId: number, data: CrearVarianteImagenDTO
) => {
    return await crearVarianteImagen(varianteId, data);
};

export const subirImagenCloudinary = async (archivo: Express.Multer.File) => {
    const resultado = await new Promise<any>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "ecommerce/variantes"
            },
            (error, resultado) => {
                if (error) {
                    reject(error);
                    return;
                }

                resolve(resultado);
            }
        );

        stream.end(archivo.buffer);
    });

    return {
        url: resultado.secure_url,
        public_id: resultado.public_id
    };
};

export const eliminarImagenCloudinary = async (publicId: string) => {

    const resultado = await cloudinary.uploader.destroy(publicId);

    return resultado;
};

export const eliminarImagenVarianteService = async (varianteId: number, imagenId: number, publicId: string) => {

    const resultadoCloudinary = await eliminarImagenCloudinary(publicId);

    if (resultadoCloudinary.result !== "ok") {
        throw new Error("Error al eliminar la imagen de Cloudinary");
    }

    const resultadoPostgreSQL = await eliminarVarianteImagen(imagenId, varianteId);

    console.log("Resultado de la eliminación en PostgreSQL:", resultadoPostgreSQL);

    return resultadoPostgreSQL;
};