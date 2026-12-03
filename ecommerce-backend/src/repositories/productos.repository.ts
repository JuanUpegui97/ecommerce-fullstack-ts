import pool from "../config/database.js";
import { CrearProductoDTO } from "../dto/producto.dto.js";

export const obtenerProductos = async () => {
    const result = await pool.query(`
        SELECT
            id,
            tipo_producto_id,
            nombre,
            descripcion,
            activo,
            fecha_creacion,
            fecha_actualizacion
        FROM productos
        ORDER BY nombre
    `);

    return result.rows;
};

export const crearProducto = async (data: CrearProductoDTO) => {
    const result = await pool.query(
        `
        INSERT INTO productos
        (tipo_producto_id, nombre, descripcion)
        VALUES ($1, $2, $3)
        RETURNING *
        `,
        [
            data.tipo_producto_id,
            data.nombre,
            data.descripcion
        ]
    );

    return result.rows[0];
};

export const obtenerProductosPorTipo = async (tipoProductoId: number) => {
    const result = await pool.query(
        `
        SELECT id, tipo_producto_id, nombre, descripcion
        FROM productos
        WHERE tipo_producto_id = $1
        ORDER BY nombre
        `,
        [tipoProductoId]
    );

    return result.rows;
};