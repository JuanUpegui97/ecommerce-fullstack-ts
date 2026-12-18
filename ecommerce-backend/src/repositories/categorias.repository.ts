
import pool from "../config/database.js";
import { crearCategoriaDto } from "../dto/categoria.dto.js";

export const obtenerCategorias = async () => {
    const result = await pool.query(`
        SELECT id, nombre, prefijo_sku
        FROM categorias
        ORDER BY nombre
    `);

    return result.rows;
};

export const obtenerCategoriasCatalogo = async () => {
    const result = await pool.query(`
        SELECT
            c.id,
            c.nombre,
            imagen.url AS imagen_url
        FROM categorias c

        LEFT JOIN LATERAL (
            SELECT vi.url
            FROM tipos_productos tp
            INNER JOIN productos p
                ON tp.id = p.tipo_producto_id
            INNER JOIN variantes v
                ON p.id = v.producto_id
            INNER JOIN variante_imagenes vi
                ON v.id = vi.variante_id

            WHERE tp.categoria_id = c.id

            ORDER BY vi.id
            LIMIT 1

        ) imagen ON TRUE

        ORDER BY c.nombre;
    `);

    return result.rows;
};

export const crearCategoria = async (data: crearCategoriaDto) => {
    try {
        const result = await pool.query(
            `INSERT INTO categorias
            (nombre, prefijo_sku)
            VALUES ($1, $2)
            RETURNING *`,
            [
                data.nombre,
                data.prefijo_sku
            ]
        );

        return result.rows[0];

    } catch (error) {
        throw error;
    }
};
