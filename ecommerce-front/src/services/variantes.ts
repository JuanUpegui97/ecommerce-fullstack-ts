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
}