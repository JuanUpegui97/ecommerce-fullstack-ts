export interface TiposProductos {
    id: number;
    categoria_id: number;
    nombre: string;
    categoria_nombre:string;
}

export interface TipoProductoCrear {
    categoria_id:number;
    nombre:string;
}

export interface ProductoDTO {
    id: number;
    tipo_producto_id: number;
    nombre: string;
    descripcion: string | null;
    activo: boolean;
    fecha_creacion: string;
    fecha_actualizacion: string;

}

export interface CrearProductoDTO {
    tipo_producto_id: number;
    nombre: string;
    descripcion: string | null;
}

export interface ProductoFormularioDTO {
    nombre: string;
    descripcion: string;
    activo: boolean;
}
