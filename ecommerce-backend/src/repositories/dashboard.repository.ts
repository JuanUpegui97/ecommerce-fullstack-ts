
import pool from "../config/database.js";


export const obtenerEstadisticasDashboard = async () => {
    const result = await pool.query(`
        SELECT
            (SELECT COUNT(*)
             FROM productos) AS total_productos,

            (SELECT COUNT(*)
             FROM variantes) AS total_variantes,

            (SELECT COUNT(*)
             FROM variantes v
             INNER JOIN productos p
                ON p.id = v.producto_id
             WHERE v.activo = TRUE
               AND v.stock > 0
               AND p.activo = TRUE
            ) AS variantes_disponibles;
    `);

    const estadisticas = result.rows[0];

    return {
        totalProductos: Number(estadisticas.total_productos),
        totalVariantes: Number(estadisticas.total_variantes),
        variantesDisponibles: Number(estadisticas.variantes_disponibles)
    };
};


export const obtenerProductosAleatorios = async () => {
    const result = await pool.query(`
        SELECT
            p.id,
            p.tipo_producto_id,
            p.nombre,
            p.descripcion,
            p.activo,
            p.fecha_creacion,

            (
                SELECT vi.url
                FROM variantes v
                INNER JOIN variante_imagenes vi
                    ON vi.variante_id = v.id
                WHERE v.producto_id = p.id
                  AND v.activo = TRUE
                ORDER BY vi.id
                LIMIT 1
            ) AS imagen

        FROM productos p

        WHERE p.activo = TRUE

        ORDER BY RANDOM()

        LIMIT 8;
    `);

    return result.rows;
};
