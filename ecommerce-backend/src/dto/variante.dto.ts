export interface CrearVarianteDTO {
    stock: number;
    precio: number;
    caracteristicas: {
        tipo_producto_atributo_valor_id: number;
    }[];
}