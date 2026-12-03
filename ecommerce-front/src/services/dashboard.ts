export interface EstadisticasDashboard {
    totalProductos: number;
    totalVariantes: number;
    variantesDisponibles: number;
}

export interface ProductoDashboard {
    id: number;
    tipo_producto_id: number;
    nombre: string;
    descripcion: string | null;
    activo: boolean;
    fecha_creacion: string;
    imagen: string | null;
}