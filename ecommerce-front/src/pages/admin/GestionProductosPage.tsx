import React, { useEffect, useState } from 'react';
import { gestionCategorias, gestionProductos, gestionTipoProductoAtributos, gestionTipoProductoAtributoValores, gestionTiposProductos, gestionVariantes } from '../../services/api';
import type { Categoria } from '../../services/categoria';
import type { ProductoDTO, TiposProductos } from '../../services/tipos_productos';
import type { TipoProductoAtributo } from '../../services/tipo_producto_atributo';
import type { TipoProductoAtributoValor, ValoresAtributosSeleccionados } from '../../services/tipo_producto_atributo_valor';
import { Form } from 'react-bootstrap';
import CrearProductoModal, { type ProductoPreview } from '../../components/admin/categorias/CrearProdcutoModal';
import type { VarianteDTO } from '../../services/variantes';

const GestionProductosPage = () => {

    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [tiposProductos, setTiposProductos] = useState<TiposProductos[]>([]);
    const [atributos, setAtributos] = useState<TipoProductoAtributo[]>([]);
    const [valores, setValores] = useState<TipoProductoAtributoValor[]>([]);
    const [productos, setProductos] = useState<ProductoDTO[]>([]);
    const [valoresSeleccionados, setValoresSeleccionados] = useState<ValoresAtributosSeleccionados[]>([]);
    const [loading, setLoading] = useState(false);
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<number>(0);
    const [tipoProductoSeleccionado, setTipoProductoSeleccionado] = useState<number>(0);
    const [atributoSeleccionado, setAtributoSeleccionado] = useState<number>(0);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [productoSeleccionado, setProductoSeleccionado] = useState<ProductoDTO | null>(null);
    const [variantes, setVariantes] = useState<VarianteDTO[]>([]);
    const [nombreProducto, setNombreProducto] = useState("");
    const [descripcionProducto, setDescripcionProducto] = useState("");
    const [precioProducto, setPrecioProducto] = useState(0);
    const [stockProducto, setStockProducto] = useState(0);

    const [imagenProducto, setImagenProducto] = useState<File | null>(null);

    const [mostrarModal, setMostrarModal] = useState(false);





    const cargarCatalogos = async () => {

        try {

            setLoading(true);

            const respuesta = await gestionCategorias.getAll();

            console.log(respuesta.data);

            setCategorias(respuesta.data);


        } catch (error) {
            console.error('Error al cargar Categorias:', error);
        } finally {
            setLoading(false);
        }

    };

    const cargarTipoProducto = async (categoriaId: number) => {
        try {
            const tipos = await gestionTiposProductos.getByCategoria(categoriaId);

            setTiposProductos(tipos.data);

        } catch (error) {
            console.error('Error al cargar Tipos Productos:', error);
        }
    };

    const cargarAtributos = async (tipoProductoId: number) => {
        try {
            const respuesta = await gestionTipoProductoAtributos.getAll(tipoProductoId);

            setAtributos(respuesta.data);

            const atributos = respuesta.data;

            const respuestasValores = await Promise.all(
                atributos.map((atributo) =>
                    gestionTipoProductoAtributoValores.getAll(atributo.id)
                )
            );

            const todosLosValores = respuestasValores.flatMap(
                (respuesta) => respuesta.data
            );


            setValores(todosLosValores);

        } catch (error) {
            console.error("Error al cargar atributos:", error);
        }
    };

    const cargarProductos = async (tipoProductoId: number) => {

        try {

            const respuesta = await gestionProductos.getByTipoProducto(tipoProductoId);

            setProductos(respuesta.data);

        } catch (error) {

            console.error('Error al cargar  Productos:', error);

        }
    };

    const cargarVariantes = async (productoId: number) => {
        try {

            const respuesta = await gestionVariantes.getByProducto(productoId);

            setVariantes(respuesta.data);

        } catch (error) {

            console.error("Error al cargar variantes:", error);
        }
    };

    const crearProducto = () => {

        console.log("Crear producto");

    }

    const renderHeader = () => {
        return (
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="mb-1">Productos</h1>
                    <p className="text-muted mb-0">
                        Administra los productos de tu tienda.
                    </p>
                </div>

                <button
                    className="btn btn-primary"
                    onClick={() => setMostrarFormulario(true)}
                >
                    + Agregar producto
                </button>
            </div>
        );
    };

    const renderFormulario = () => {
        if (!mostrarFormulario) {
            return null;
        }

        return (
            <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                    <h4 className="mb-4">Agregar producto</h4>

                    {renderCategorias()}
                </div>
            </div>

        );
    };

    const renderCategorias = () => {
        return (
            <div className="mb-4">
                <div className="row">

                    <div className="col-md-6">
                        <label
                            htmlFor="categoria"
                            className="form-label fw-semibold"
                        >
                            Categoría
                        </label>

                        <select
                            id="categoria"
                            className="form-select"
                            value={categoriaSeleccionada ?? ""}
                            onChange={(e) => {
                                const categoriaId = Number(e.target.value);

                                setCategoriaSeleccionada(categoriaId);
                                setTipoProductoSeleccionado(0);

                                if (categoriaId) {
                                    cargarTipoProducto(categoriaId);
                                }
                            }}
                        >
                            <option value="">
                                -- Seleccione una categoría --
                            </option>

                            {categorias.map((categoria) => (
                                <option
                                    key={categoria.id}
                                    value={categoria.id}
                                >
                                    {categoria.nombre}
                                </option>
                            ))}
                        </select>
                    </div>

                    {categoriaSeleccionada !== 0 && (
                        <div className="col-md-6">
                            {renderTiposProductos()}
                        </div>
                    )}

                </div>

                {tipoProductoSeleccionado !== 0 && (
                    <div className="mt-4">
                        {renderProductos()}
                    </div>
                )}
            </div>
        );
    };

    const renderTiposProductos = () => {
        return (
            <div>
                <label
                    htmlFor="tiposProductos"
                    className="form-label fw-semibold"
                >
                    Tipo de producto
                </label>

                <select
                    id="tiposProductos"
                    className="form-select"
                    value={tipoProductoSeleccionado ?? ""}
                    onChange={(e) => {
                        const tipoProductoId = Number(e.target.value);

                        setTipoProductoSeleccionado(tipoProductoId);

                        if (tipoProductoId) {
                            setProductos([]);
                            cargarProductos(tipoProductoId);
                        } else {
                            setProductos([]);
                        }
                    }}
                >
                    <option value="">
                        -- Seleccione un tipo de producto --
                    </option>

                    {tiposProductos.map((tipo) => (
                        <option key={tipo.id} value={tipo.id}>
                            {tipo.nombre}
                        </option>
                    ))}
                </select>

            </div>
        );
    };

    const renderTiposProductosAtributos = () => {
        return (
            <div className="mb-4">
                <label className="form-label fw-semibold">
                    Atributos
                </label>

                <div className="row">
                    {atributos.map((atributo) => {
                        const valoresAtributo = valores.filter(
                            (valor) =>
                                valor.tipo_producto_atributo_id === atributo.id
                        );

                        return (
                            <div
                                key={atributo.id}
                                className="col-md-4 mb-3"
                            >
                                <label className="form-label">
                                    {atributo.nombre}
                                </label>

                                <select
                                    className="form-select"
                                    onChange={(e) => {
                                        const atributoId = atributo.id;
                                        const valorId = Number(e.target.value);

                                        const valorAtributo: ValoresAtributosSeleccionados = {
                                            tipo_producto_atributo_id: atributoId,
                                            tipo_producto_atributo_valor_id: valorId
                                        };

                                        setValoresSeleccionados((anteriores) => [
                                            ...anteriores.filter(
                                                (anterior) =>
                                                    anterior.tipo_producto_atributo_id !==
                                                    valorAtributo.tipo_producto_atributo_id
                                            ),
                                            valorAtributo
                                        ]);

                                        console.log(valorAtributo);
                                    }}
                                >
                                    <option value="">
                                        -- Seleccione {atributo.nombre} --
                                    </option>

                                    {valoresAtributo.map((valor) => (
                                        <option
                                            key={valor.id}
                                            value={valor.id}
                                        >
                                            {valor.valor}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    const renderDatosProducto = () => {
        return (
            <div className="mt-4">
                <h5 className="mb-3">Datos del producto</h5>

                <Form>
                    <div className="row">
                        <div className="col-md-6">
                            <Form.Group className="mb-3" controlId="nombreProducto">
                                <Form.Label>Nombre producto</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={nombreProducto}
                                    onChange={(e) => setNombreProducto(e.target.value)}
                                />
                            </Form.Group>
                        </div>

                        <div className="col-md-3">
                            <Form.Group className="mb-3" controlId="precioProducto">
                                <Form.Label>Precio</Form.Label>
                                <Form.Control
                                    type="number"
                                    value={precioProducto}
                                    onChange={(e) => setPrecioProducto(Number(e.target.value))}
                                />
                            </Form.Group>
                        </div>

                        <div className="col-md-3">
                            <Form.Group className="mb-3" controlId="stockProducto">
                                <Form.Label>Stock</Form.Label>
                                <Form.Control
                                    type="number"
                                    value={stockProducto}
                                    onChange={(e) => setStockProducto(Number(e.target.value))}
                                />
                            </Form.Group>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-6">
                            <Form.Group className="mb-3" controlId="descripcionProducto">
                                <Form.Label>Descripción</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={3}
                                    value={descripcionProducto}
                                    onChange={(e) => setDescripcionProducto(e.target.value)}
                                />
                            </Form.Group>
                        </div>


                        <div className="col-md-6">
                            {renderImagenProducto()}
                        </div>

                    </div>

                    <div className="d-flex justify-content-end mt-4">
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() => setMostrarModal(true)}
                        >
                            Crear producto
                        </button>
                    </div>


                </Form>
            </div>
        );
    };

    const renderProductos = () => {
        return (
            <div className="mt-4">
                <h5 className="mb-3">Productos existentes</h5>

                {productos.length === 0 ? (
                    <p className="text-muted">
                        No hay productos registrados para este tipo.
                    </p>
                ) : (
                    <div className="row">
                        {productos.map((producto) => (
                            <div key={producto.id} className="col-md-4 mb-3">
                                <div
                                    className="card"
                                    role="button"
                                    onClick={() => {
                                        setProductoSeleccionado(producto);
                                        setVariantes([]);
                                        cargarVariantes(producto.id);
                                    }}
                                >
                                    <div className="card-body">
                                        <h6>{producto.nombre}</h6>

                                        <p className="text-muted mb-0">
                                            {producto.descripcion}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {productoSeleccionado !== null && (
                    <div className="mt-4">
                        {renderVariantes()}
                    </div>
                )}
            </div>
        );
    };

    const renderVariantes = () => {
        return (
            <div className="mt-4">
                <h5>Variantes de {productoSeleccionado?.nombre}</h5>

                {variantes.length === 0 ? (
                    <p className="text-muted">
                        Este producto todavía no tiene variantes.
                    </p>
                ) : (
                    <div className="row">
                        {variantes.map((variante) => (
                            <div key={variante.id} className="col-md-4 mb-3">
                                <div className="card">
                                    <div className="card-body">
                                        <h6>SKU: {variante.sku}</h6>

                                        <p>Precio: {variante.precio} €</p>
                                        <p>Stock: {variante.stock}</p>

                                        <div>
                                            <strong>Características:</strong>

                                            {variante.caracteristicas.map((caracteristica, index) => (
                                                <p key={index} className="mb-1">
                                                    {caracteristica.atributo}: {caracteristica.valor}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    };

    const renderImagenProducto = () => {
        return (
            <div>
                <Form.Label>Imagen del producto</Form.Label>

                <div
                    className="border rounded p-4 text-center"
                    style={{ cursor: "pointer" }}
                >
                    <p className="mb-2">
                        Arrastra una imagen aquí
                    </p>

                    <p className="text-muted mb-3">
                        o selecciona un archivo
                    </p>

                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                            const archivo = e.target.files?.[0] ?? null;
                            setImagenProducto(archivo);
                        }}
                    />

                    {imagenProducto && (
                        <p className="mt-3 mb-0">
                            Archivo seleccionado: {imagenProducto.name}
                        </p>
                    )}
                </div>
            </div>
        );
    };

    const productoPreview: ProductoPreview = {
        categoria: categorias.find(
            (categoria) => categoria.id === categoriaSeleccionada
        )?.nombre ?? "",

        tipoProducto: tiposProductos.find(
            (tipo) => tipo.id === tipoProductoSeleccionado
        )?.nombre ?? "",

        nombre: nombreProducto,
        descripcion: descripcionProducto,
        precio: precioProducto,
        stock: stockProducto,

        atributos: valoresSeleccionados.map((seleccion) => ({
            nombre: atributos.find(
                (atributo) => atributo.id === seleccion.tipo_producto_atributo_id
            )?.nombre ?? "",

            valor: valores.find(
                (valor) => valor.id === seleccion.tipo_producto_atributo_valor_id
            )?.valor ?? ""
        })),

        imagen: imagenProducto
    };

    useEffect(() => {

        cargarCatalogos();

    }, []);



    return (
        <div className="container py-4">
            {renderHeader()}
            {renderFormulario()}

            <CrearProductoModal
                show={mostrarModal}
                onClose={() => setMostrarModal(false)}
                producto={productoPreview}
                onConfirm={crearProducto}
            />
        </div>
    );
};

export default GestionProductosPage;