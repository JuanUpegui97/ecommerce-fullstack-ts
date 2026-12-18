export interface VarianteCaracteristicaDTO {
    atributo: string;
    valor: string;
}

export interface VarianteImagenDTO {
    id: number;
    url: string;
    public_id: string;
}

export interface VarianteDTO {
    id: number;
    producto_id: number;
    sku: string;
    stock: number;
    activo: boolean;
    precio: string;
    caracteristicas: VarianteCaracteristicaDTO[];
    imagenes: VarianteImagenDTO[];
}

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


export interface VarianteFormularioDTO {
    stock: number;
    precio: number;
    activo: boolean;
}
