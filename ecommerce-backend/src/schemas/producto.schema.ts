import { z } from "zod";

export const crearProductoSchema = z.object({
    tipo_producto_id: z.number().int().positive(),
    nombre: z.string().min(2),
    descripcion: z.string().optional()
});

export const obtenerProductosPorTipoSchema = z.object({
    tipoProductoId: z.coerce.number().int().positive()
});