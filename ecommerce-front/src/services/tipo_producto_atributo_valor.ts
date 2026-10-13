export interface CrearTipoProductoAtributoValorDTO {
    valor: string;
}

export interface TipoProductoAtributoValor {
    id: number;
    tipo_producto_atributo_id: number;
    valor: string;
}

export interface ValoresAtributosSeleccionados {
    tipo_producto_atributo_id: number;
    tipo_producto_atributo_valor_id: number;
}