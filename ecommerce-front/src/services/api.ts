import axios from 'axios';
import type { LoginCredentials, LoginResponse } from '../types/auth.types';
import type { Categoria, CategoriaCatalogoDTO, CategoriaCrear } from './categoria';
import type { CrearProductoDTO, ProductoDTO, ProductoFormularioDTO, TipoProductoCrear, TiposProductos } from './tipos_productos';
import type { TipoProductoAtributo } from './tipo_producto_atributo';
import type { TipoProductoAtributoValor } from './tipo_producto_atributo_valor';
import type { ActualizarVarianteDTO, CrearVarianteDTO, VarianteDTO, VariantesShowDTO } from './variantes';
import type { EstadisticasDashboard, ProductoDashboard } from './dashboard';



const API_URL = 'http://localhost:3000/api';

const api = axios.create({
    baseURL: API_URL,


});

api.interceptors.request.use((config) => {

    const token = localStorage.getItem('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});



// Servicio para autenticar


export const authService = {

    login: (credenciales: LoginCredentials) => api.post<LoginResponse>("/login", credenciales)

};


// Sercicio para los prodcutos 

export const gestionProductos = {

    getAll: () => api.get<VariantesShowDTO[]>('/productos'),

    getByTipoProducto: (tipoProductoId: number) => api.get<ProductoDTO[]>(`/productos/tipo/${tipoProductoId}`),

    update: (id: number, data: ProductoFormularioDTO) => api.put<ProductoDTO>(`/productos/${id}`, data),

    create: (data: CrearProductoDTO) => api.post<ProductoDTO>('/productos', data)
};

// Sercicio para Categorias

export const gestionCategorias = {

    getAll: () => api.get<Categoria[]>("/categoria"),

    getCategoriasCatalogo: () => api.get<CategoriaCatalogoDTO[]>("/categoria/catalogo"),

    create: (data: CategoriaCrear) => api.post("/categoria", data)

}

// Sercicio para Tipos de Prodcutos

export const gestionTiposProductos = {

    getAll: () => api.get<TiposProductos[]>("/tipos-producto"),

    create: (data: TipoProductoCrear) => api.post("/tipos-producto", data),

    getByCategoria: (categoriaId: number) => api.get(`/tipos-producto/categoria/${categoriaId}`)


}

// Servicio para Tipo Producto Atributos

export const gestionTipoProductoAtributos = {

    getAll: (tipoProductoId: number) =>
        api.get<TipoProductoAtributo[]>(
            `/tipo-producto/${tipoProductoId}/atributos`
        ),

    create: (tipoProductoId: number, data: { nombre: string }) =>
        api.post(`/tipo-producto/${tipoProductoId}/atributos`, data)

};

// Servicio para Tipo Producto Atributo Valores

export const gestionTipoProductoAtributoValores = {

    getAll: (tipoProductoAtributoId: number) =>
        api.get<TipoProductoAtributoValor[]>(
            `/tipo-producto-atributo/${tipoProductoAtributoId}/valores`
        ),

    create: (tipoProductoAtributoId: number, data: { valor: string }) =>
        api.post(`/tipo-producto-atributo/${tipoProductoAtributoId}/valores`, data)

};

// Servicio para variantes

export const gestionVariantes = {

    getByProducto: (productoId: number) => api.get<VarianteDTO[]>(`/productos/${productoId}/variantes`),

    create: (productoId: number, data: CrearVarianteDTO) => api.post<VarianteDTO>(`/productos/${productoId}/variantes`, data),

    subirImagenes: (varianteId: number, images: File[]) => {
        const formData = new FormData();

        images.forEach((image) => {
            formData.append("imagen", image);
        });

        return api.post(
            `/variantes/${varianteId}/imagenes`,
            formData
        );
    },

    update: (varianteId: number, data: ActualizarVarianteDTO) => api.put<VarianteDTO>(`/variantes/${varianteId}`, data),

    eliminarImagen: (varianteId: number, imagenId: number, publicId: string) => api.delete(`/variantes/${varianteId}/imagenes/${imagenId}`, {
        data: {
            public_id: publicId
        }
    })

};

// servicio para dashboard

export const gestionDashboard = {
    getEstadisticas: () => api.get<EstadisticasDashboard>("/dashboard/estadisticas"),

    getProductosAleatorios: () => api.get<ProductoDashboard[]>("/dashboard/productos-aleatorios")
};

export default api;

