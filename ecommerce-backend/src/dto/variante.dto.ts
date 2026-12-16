export interface CrearVarianteDTO {
    stock: number;
    precio: number;
    activo: boolean;
    caracteristicas: {
        tipo_producto_atributo_valor_id: number;
    }[];
}

export interface ActualizarVarianteDTO {
    stock: number;
    precio: number;
    activo: boolean;
    caracteristicas: {
        tipo_producto_atributo_valor_id: number;
    }[];
}