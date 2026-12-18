import pool from "../config/database.js";
import { ActualizarProductoDTO, CrearProductoDTO } from "../dto/producto.dto.js";

export const obtenerProductos = async () => {
    const result = await pool.query(`
        SELECT DISTINCT ON (p.id)
        p.id,
        p.tipo_producto_id,
            p.nombre,
            p.descripcion,
            v.precio,
            i.url
        FROM productos p
            INNER JOIN variantes v
           ON p.id  = v.producto_id
      INNER JOIN variante_imagenes i
        ON i.variante_id = v.id
        WHERE p.activo = TRUE
        AND v.activo = TRUE
        AND v.stock > 0 
        ORDER BY p.id, v.precio ASC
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

export const actualizarProducto = async (id: number, data: ActualizarProductoDTO) => {
    const result = await pool.query(
        `
        UPDATE productos
        SET
            nombre = $1,
            descripcion = $2,
            activo = $3
        WHERE id = $4
        RETURNING *
        `,
        [
            data.nombre,
            data.descripcion,
            data.activo,
            id
        ]
    );

    return result.rows[0];
};

export const obtenerProductosPorTipo = async (tipoProductoId: number) => {
    const result = await pool.query(
        `
        SELECT id, tipo_producto_id, nombre, descripcion, activo, fecha_creacion, fecha_actualizacion
        FROM productos
        WHERE tipo_producto_id = $1
        ORDER BY nombre
        `,
        [tipoProductoId]
    );

    return result.rows;
};