import { z } from "zod";

export const crearProductoSchema = z.object({
    tipo_producto_id: z.number().int().positive(),
    nombre: z.string().min(2),
    descripcion: z.string().optional(),
    activo: z.boolean()
});

export const actualizarProductoSchema = z.object({
    nombre: z.string(),
    descripcion: z.string(),
    activo: z.boolean()
});

export const obtenerProductosPorTipoSchema = z.object({
    tipoProductoId: z.coerce.number().int().positive()
});