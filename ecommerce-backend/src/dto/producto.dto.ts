export interface CrearProductoDTO {
    tipo_producto_id: number;
    nombre: string;
    descripcion?: string;
    activo: boolean;
}

export interface ActualizarProductoDTO {
    nombre: string;
    descripcion: string;
    activo: boolean;
}