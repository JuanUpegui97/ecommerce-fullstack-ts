import pool from "../config/database.js";
import { CrearVarianteImagenDTO } from "../dto/variante_imagen.dto.js";

export const obtenerImagenesPorVariante = async (varianteId: number) => {
    const result = await pool.query(
        `
        SELECT id, variante_id, url
        FROM variante_imagenes
        WHERE variante_id = $1
        ORDER BY id
        `,
        [varianteId]
    );

    return result.rows;
};

export const crearVarianteImagen = async (
    varianteId: number,
    data: CrearVarianteImagenDTO
) => {
    const result = await pool.query(
        `
        INSERT INTO variante_imagenes
        (variante_id, url, public_id)
        VALUES ($1, $2, $3)
        RETURNING *
        `,
        [
            varianteId,
            data.url,
            data.public_id
        ]
    );

    return result.rows[0];
};

export const eliminarVarianteImagen = async (imagenId: number, varianteId: number) => {
    const result = await pool.query(
        `
        DELETE FROM variante_imagenes
        WHERE id = $1 AND variante_id = $2
        RETURNING *
        `,
        [imagenId, varianteId]
    );

    return result.rows[0];
};