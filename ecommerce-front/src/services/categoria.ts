export interface Categoria {
    id: number;
    nombre: string;
    prefijo_sku: string;
}

export interface CategoriaCatalogoDTO {
    id: number;
    nombre: string;
    imagen_url: string;
}

export interface CategoriaCrear {
    nombre: string;
    prefijo_sku: string;
}