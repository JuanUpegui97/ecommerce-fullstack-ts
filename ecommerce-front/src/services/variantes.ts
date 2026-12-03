export interface VarianteCaracteristicaDTO {
    atributo: string;
    valor: string;
}

export interface VarianteDTO {
    id: number;
    producto_id: number;
    sku: string;
    stock: number;
    precio: string;
    caracteristicas: VarianteCaracteristicaDTO[];
    imagenes: string[];
}

export interface CrearVarianteDTO {
    stock: number;
    precio: number;
    caracteristicas: {
        tipo_producto_atributo_valor_id: number;
    }[];
}

