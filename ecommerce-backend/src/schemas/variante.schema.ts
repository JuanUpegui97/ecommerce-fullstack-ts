
import { z } from "zod";

export const crearVarianteSchema = z.object({
    stock: z.number().int().min(0),
    precio: z.number().positive(),
    activo: z.boolean(),
    caracteristicas: z.array(
        z.object({
            tipo_producto_atributo_valor_id: z.number().int().positive()
        })
    ).min(1)
});