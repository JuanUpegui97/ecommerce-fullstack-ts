import pool from "../config/database.js";
import { ActualizarVarianteDTO, CrearVarianteDTO } from "../dto/variante.dto.js";

export const obtenerVariantesPorProducto = async (productoId: number) => {
    const result = await pool.query(
        `
        SELECT
            v.id,
            v.producto_id,
            v.sku,
            v.stock,
            v.precio,
            v.activo,

            COALESCE(
                JSON_AGG(
                    JSON_BUILD_OBJECT(
                        'atributo', a.nombre,
                        'valor', av.valor
                    )
                    ORDER BY a.id
                ) FILTER (WHERE a.id IS NOT NULL),
                '[]'
            ) AS caracteristicas,

            COALESCE(
                (
                    SELECT JSON_AGG(
                    JSON_BUILD_OBJECT(
                        'id', vi.id,
                        'url', vi.url,
                        'public_id', vi.public_id
                    )
                    ORDER BY vi.id
                )
                FROM variante_imagenes vi
                WHERE vi.variante_id = v.id
                ),
                '[]'
            ) AS imagenes

        FROM variantes v

        LEFT JOIN variante_caracteristicas vc
            ON vc.variante_id = v.id

        LEFT JOIN tipo_producto_atributo_valores av
            ON av.id = vc.tipo_producto_atributo_valor_id

        LEFT JOIN tipo_producto_atributos a
            ON a.id = av.tipo_producto_atributo_id

        WHERE v.producto_id = $1

        GROUP BY v.id

        ORDER BY v.id;
        `,
        [productoId]
    );

    return result.rows;

};

export const crearVariante = async (productoId: number, data: CrearVarianteDTO) => {

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // 1. Obtener categoría, tipo de producto y bloquear categoría
        const categoriaResult = await client.query(
            `
            SELECT
                c.id,
                c.prefijo_sku,
                tp.id AS tipo_producto_id
            FROM productos p
            INNER JOIN tipos_productos tp
                ON tp.id = p.tipo_producto_id
            INNER JOIN categorias c
                ON c.id = tp.categoria_id
            WHERE p.id = $1
            FOR UPDATE OF c
            `,
            [productoId]
        );

        if (categoriaResult.rowCount === 0) {
            throw new Error("Producto no encontrado");
        }

        const categoria = categoriaResult.rows[0];

        // 2. Obtener los IDs de las características recibidas
        const valoresIds = data.caracteristicas.map(
            caracteristica =>
                caracteristica.tipo_producto_atributo_valor_id
        );

        // 3. Validar que los valores pertenezcan al tipo de producto
        const validacionResult = await client.query(
            `
            SELECT COUNT(DISTINCT v.id) AS total_validos
            FROM tipo_producto_atributo_valores v
            INNER JOIN tipo_producto_atributos a
                ON a.id = v.tipo_producto_atributo_id
            WHERE a.tipo_producto_id = $1
              AND v.id = ANY($2::INTEGER[])
            `,
            [categoria.tipo_producto_id, valoresIds]
        );

        const totalValidos = Number(
            validacionResult.rows[0].total_validos
        );

        if (totalValidos !== valoresIds.length) {
            throw new Error(
                "Una o varias características no pertenecen al tipo de producto"
            );
        }

        // 4. Validar que no se repita el mismo atributo
        const atributosResult = await client.query(
            `
            SELECT
                v.tipo_producto_atributo_id
            FROM tipo_producto_atributo_valores v
            WHERE v.id = ANY($1::INTEGER[])
            `,
            [valoresIds]
        );

        const atributosIds = atributosResult.rows.map(
            fila => fila.tipo_producto_atributo_id
        );

        if (new Set(atributosIds).size !== atributosIds.length) {
            throw new Error(
                "No se pueden repetir características del mismo atributo"
            );
        }

        // 5. Obtener el último número utilizado en la categoría
        const skuResult = await client.query(
            `
            SELECT COALESCE(
                MAX(
                    CAST(SUBSTRING(v.sku FROM 4) AS INTEGER)
                ),
                0
            ) AS ultimo_numero
            FROM variantes v
            INNER JOIN productos p
                ON p.id = v.producto_id
            INNER JOIN tipos_productos tp
                ON tp.id = p.tipo_producto_id
            WHERE tp.categoria_id = $1
              AND v.sku LIKE $2
            `,
            [categoria.id, `${categoria.prefijo_sku}%`]
        );

        // 6. Generar SKU
        const siguienteNumero =
            Number(skuResult.rows[0].ultimo_numero) + 1;

        const sku = `${categoria.prefijo_sku}${String(
            siguienteNumero
        ).padStart(6, "0")}`;

        // 7. Crear la variante
        const varianteResult = await client.query(
            `
            INSERT INTO variantes
            (producto_id, sku, stock, precio, activo)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *
            `,
            [productoId, sku, data.stock, data.precio, data.activo]
        );

        const variante = varianteResult.rows[0];

        // 8. Asociar las características
        for (const caracteristica of data.caracteristicas) {
            await client.query(
                `
                INSERT INTO variante_caracteristicas
                (variante_id, tipo_producto_atributo_valor_id)
                VALUES ($1, $2)
                `,
                [
                    variante.id,
                    caracteristica.tipo_producto_atributo_valor_id
                ]
            );
        }

        // 9. Confirmar transacción
        await client.query("COMMIT");

        return {
            ...variante,
            caracteristicas: data.caracteristicas
        };

    } catch (error) {
        try {
            await client.query("ROLLBACK");
        } catch (rollbackError) {
            console.error("Error al ejecutar ROLLBACK:", rollbackError);
        }

        throw error;

    } finally {
        client.release();
    }
};

export const actualizarVariante = async (varianteId: number, data: ActualizarVarianteDTO) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // 1. Obtener el tipo de producto de la variante
        const varianteActualResult = await client.query(
            `
            SELECT
                v.id,
                tp.id AS tipo_producto_id
            FROM variantes v
            INNER JOIN productos p
                ON p.id = v.producto_id
            INNER JOIN tipos_productos tp
                ON tp.id = p.tipo_producto_id
            WHERE v.id = $1
            `,
            [varianteId]
        );

        if (varianteActualResult.rowCount === 0) {
            throw new Error("Variante no encontrada");
        }

        const varianteActual = varianteActualResult.rows[0];

        // 2. Obtener los IDs de las características recibidas
        const valoresIds = data.caracteristicas.map(
            caracteristica =>
                caracteristica.tipo_producto_atributo_valor_id
        );

        // 3. Validar que los valores pertenezcan al tipo de producto
        const validacionResult = await client.query(
            `
            SELECT COUNT(DISTINCT v.id) AS total_validos
            FROM tipo_producto_atributo_valores v
            INNER JOIN tipo_producto_atributos a
                ON a.id = v.tipo_producto_atributo_id
            WHERE a.tipo_producto_id = $1
              AND v.id = ANY($2::INTEGER[])
            `,
            [varianteActual.tipo_producto_id, valoresIds]
        );

        const totalValidos = Number(
            validacionResult.rows[0].total_validos
        );

        if (totalValidos !== valoresIds.length) {
            throw new Error(
                "Una o varias características no pertenecen al tipo de producto"
            );
        }

        // 4. Validar que no se repita el mismo atributo
        const atributosResult = await client.query(
            `
            SELECT
                v.tipo_producto_atributo_id
            FROM tipo_producto_atributo_valores v
            WHERE v.id = ANY($1::INTEGER[])
            `,
            [valoresIds]
        );

        const atributosIds = atributosResult.rows.map(
            fila => fila.tipo_producto_atributo_id
        );

        if (new Set(atributosIds).size !== atributosIds.length) {
            throw new Error(
                "No se pueden repetir características del mismo atributo"
            );
        }

        // 5. Actualizar los datos de la variante
        const varianteResult = await client.query(
            `
            UPDATE variantes
            SET
                stock = $1,
                precio = $2,
                activo = $3
            WHERE id = $4
            RETURNING *
            `,
            [
                data.stock,
                data.precio,
                data.activo,
                varianteId
            ]
        );

        const variante = varianteResult.rows[0];

        // 6. Eliminar las características anteriores
        await client.query(
            `
            DELETE FROM variante_caracteristicas
            WHERE variante_id = $1
            `,
            [varianteId]
        );

        // 7. Insertar las nuevas características
        for (const caracteristica of data.caracteristicas) {
            await client.query(
                `
                INSERT INTO variante_caracteristicas
                (variante_id, tipo_producto_atributo_valor_id)
                VALUES ($1, $2)
                `,
                [
                    varianteId,
                    caracteristica.tipo_producto_atributo_valor_id
                ]
            );
        }

        // 8. Confirmar la transacción
        await client.query("COMMIT");

        return {
            ...variante,
            caracteristicas: data.caracteristicas
        };

    } catch (error) {
        try {
            await client.query("ROLLBACK");
        } catch (rollbackError) {
            console.error("Error al ejecutar ROLLBACK:", rollbackError);
        }

        throw error;

    } finally {
        client.release();
    }
};
