import React, { useEffect, useState } from 'react';
import { gestionCategorias, gestionDashboard, gestionProductos, gestionTipoProductoAtributos, gestionTipoProductoAtributoValores, gestionTiposProductos, gestionVariantes } from '../../services/api';
import type { Categoria } from '../../services/categoria';
import type { ProductoDTO, ProductoFormularioDTO, TiposProductos } from '../../services/tipos_productos';
import type { TipoProductoAtributo } from '../../services/tipo_producto_atributo';
import type { TipoProductoAtributoValor, ValoresAtributosSeleccionados } from '../../services/tipo_producto_atributo_valor';
import type { CrearVarianteDTO, VarianteDTO } from '../../services/variantes';
import CrearVarianteModal from '../../components/admin/categorias/CrearVarianteModal';
import CrearProductoModal from '../../components/admin/categorias/ProductoModal';
import type { EstadisticasDashboard, ProductoDashboard } from '../../services/dashboard';
import { Card, Dropdown } from 'react-bootstrap';
import ProductoModal from '../../components/admin/categorias/ProductoModal';


const GestionProductosPage = () => {

    // CATÁLOGOS

    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [tiposProductos, setTiposProductos] = useState<TiposProductos[]>([]);
    const [atributos, setAtributos] = useState<TipoProductoAtributo[]>([]);
    const [valores, setValores] = useState<TipoProductoAtributoValor[]>([]);
    const [productos, setProductos] = useState<ProductoDTO[]>([]);
    const [variantes, setVariantes] = useState<VarianteDTO[]>([]);


    // ELEMENTOS SELECCIONADOS

    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<number>(0);
    const [tipoProductoSeleccionado, setTipoProductoSeleccionado] = useState<number>(0);
    const [productoSeleccionado, setProductoSeleccionado] = useState<ProductoDTO | null>(null);
    const [valoresSeleccionados, setValoresSeleccionados] = useState<ValoresAtributosSeleccionados[]>([]);


    // FORMULARIO DE CREACIÓN

    // Producto
    const [productoFormulario, setProductoFormulario] = useState<ProductoFormularioDTO>({
        nombre: "",
        descripcion: "",
        activo: true
    });

    // Variante
    const [precioProducto, setPrecioProducto] = useState(0);
    const [stockProducto, setStockProducto] = useState(0);
    const [imagenesProducto, setImagenesProducto] = useState<File[]>([]);


    // MODALES

    // Crear
    const [mostrarModalVariante, setMostrarModalVariante] = useState(false);
    const [mostrarModalProducto, setMostrarModalProducto] = useState(false);

    // Editar producto
    const [productoEditar, setProductoEditar] = useState<ProductoDTO | null>(null);
    const [modoModalProducto, setModoModalProducto] = useState<"crear" | "editar">("crear");


    // DASHBOARD

    const [estadisticas, setEstadisticas] = useState<EstadisticasDashboard | null>(null);
    const [productosAleatorios, setProductosAleatorios] = useState<ProductoDashboard[]>([]);


    // ESTADOS DE CARGA

    const [loading, setLoading] = useState(false);
    const [cargandoDashboard, setCargandoDashboard] = useState(false);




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

            console.log("Atributos cargados:", respuesta.data);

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

            console.log("Valores cargados:", todosLosValores);

        } catch (error) {
            console.error("Error al cargar atributos:", error);
        }
    };

    const cargarProductos = async (tipoProductoId: number) => {

        try {

            const respuesta = await gestionProductos.getByTipoProducto(tipoProductoId);

            setProductos(respuesta.data);

            console.log("Productos cargados:", respuesta.data);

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

    const cargarDashboard = async () => {
        try {
            setCargandoDashboard(true);

            const [responseEstadisticas, responseProductos] = await Promise.all([
                gestionDashboard.getEstadisticas(),
                gestionDashboard.getProductosAleatorios()
            ]);

            setEstadisticas(responseEstadisticas.data);
            setProductosAleatorios(responseProductos.data);

        } catch (error) {
            console.error("Error al cargar dashboard:", error);
        } finally {
            setCargandoDashboard(false);
        }
    };

    const crearProducto = async () => {
        try {
            await gestionProductos.create({
                nombre: productoFormulario.nombre,
                descripcion: productoFormulario.descripcion,
                tipo_producto_id: tipoProductoSeleccionado
            });

            setProductoFormulario({
                nombre: "",
                descripcion: "",
                activo: true
            });

            setMostrarModalProducto(false);

            if (tipoProductoSeleccionado) {
                cargarProductos(tipoProductoSeleccionado);
            }
        } catch (error) {
            console.error("Error al crear el producto:", error);
        }
    };

    const editarProducto = async () => {
        if (!productoEditar) return;

        try {
            await gestionProductos.update(productoEditar.id, {
                nombre: productoFormulario.nombre,
                descripcion: productoFormulario.descripcion,
                activo: productoFormulario.activo
            });

            setProductoFormulario({
                nombre: "",
                descripcion: "",
                activo: true
            });

            setProductoEditar(null);
            setMostrarModalProducto(false);

            if (tipoProductoSeleccionado) {
                cargarProductos(tipoProductoSeleccionado);
            }
        } catch (error) {
            console.error("Error al editar el producto:", error);
        }
    }

    const crearVariante = async () => {
        try {
            if (!productoSeleccionado) return;

            const data: CrearVarianteDTO = {
                stock: stockProducto,
                precio: precioProducto,
                caracteristicas: valoresSeleccionados.map((item) => ({
                    tipo_producto_atributo_valor_id:
                        item.tipo_producto_atributo_valor_id
                }))
            };

            const respuesta = await gestionVariantes.create(
                productoSeleccionado.id,
                data
            );

            const varianteId = respuesta.data.id;

            console.log("imagenesProducto", imagenesProducto);

            if (imagenesProducto.length > 0) {
                await gestionVariantes.subirImagenes(
                    varianteId,
                    imagenesProducto
                );
            }

            setStockProducto(0);
            setPrecioProducto(0);
            setValoresSeleccionados([]);
            setImagenesProducto([]);
            setMostrarModalVariante(false);

            cargarVariantes(productoSeleccionado.id);

        } catch (error) {
            console.error("Error al crear la variante:", error);
        }
    };

    const renderHeader = () => {
        return (
            <div className="mb-4">
                <h1 className="mb-1">Productos</h1>
                <p className="text-muted mb-0">
                    Administra los productos de tu tienda.
                </p>
            </div>
        );
    };

    const renderEstadisticasDashboard = () => {
        return (
            <div className="row g-3 mb-4">
                <div className="col-md-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-muted mb-1">Total productos</p>
                            <h3>{estadisticas?.totalProductos ?? 0}</h3>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-muted mb-1">Total variantes</p>
                            <h3>{estadisticas?.totalVariantes ?? 0}</h3>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-muted mb-1">Variantes disponibles</p>
                            <h3>{estadisticas?.variantesDisponibles ?? 0}</h3>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const renderProductosCarrusel = () => {
        return (
            <div className="card shadow-sm mb-4">
                <div className="card-body">
                    <h5 className="mb-3">Productos destacados</h5>

                    {cargandoDashboard ? (
                        <p className="text-muted">Cargando productos...</p>
                    ) : productosAleatorios.length === 0 ? (
                        <p className="text-muted">No hay productos disponibles.</p>
                    ) : (
                        <div className="d-flex gap-3 overflow-auto pb-2">
                            {productosAleatorios.map((producto) => (
                                <div
                                    key={producto.id}
                                    className="card flex-shrink-0"
                                    style={{ width: "220px" }}
                                >
                                    <img
                                        src={producto.imagen || "/placeholder.png"}
                                        alt={producto.nombre}
                                        className="card-img-top"
                                        style={{
                                            height: "160px",
                                            objectFit: "cover"
                                        }}
                                    />

                                    <div className="card-body">
                                        <h6 className="card-title">
                                            {producto.nombre}
                                        </h6>

                                        <p className="text-muted small mb-0">
                                            {producto.descripcion || "Sin descripción"}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        );
    };

    const renderCategorias = () => {

        if (loading) {
            return <p className="text-muted">Cargando categorías...</p>;
        }

        return (
            <div className="card shadow-sm border-0 mb-4">
                <div className="card-body p-4">

                    <h5 className="mb-3">Catálogo de productos</h5>
                    <p className="text-muted mb-4">
                        Selecciona una categoría y un tipo de producto para consultar su catálogo.
                    </p>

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
                                    setTiposProductos([]);
                                    setProductos([]);
                                    setProductoSeleccionado(null);
                                    setVariantes([]);
                                    setAtributos([]);
                                    setValores([]);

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
                        <div className="mt-4 pt-3 border-top">
                            {renderProductos()}
                        </div>
                    )}

                </div>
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

                        setProductos([]);
                        setProductoSeleccionado(null);
                        setVariantes([]);
                        setAtributos([]);
                        setValores([]);

                        if (tipoProductoId) {
                            cargarProductos(tipoProductoId);
                            cargarAtributos(tipoProductoId);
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


    const renderProductos = () => {
        return (
            <div className="mt-4">

                <div className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                        <h5 className="mb-1">Productos</h5>
                        <p className="text-muted mb-0">
                            Selecciona un producto para administrar sus variantes.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => {
                            setModoModalProducto("crear");
                            setProductoEditar(null);
                            setProductoFormulario({
                                nombre: "",
                                descripcion: "",
                                activo: true
                            });
                            setMostrarModalProducto(true);
                        }}
                    >
                        + Crear producto
                    </button>
                </div>

                {productos.length === 0 ? (
                    <div className="text-center border rounded p-4">
                        <p className="text-muted mb-2">
                            No hay productos registrados para este tipo.
                        </p>
                        <p className="mb-0">
                            Puedes crear el primero con el botón «Crear producto».
                        </p>
                    </div>
                ) : (
                    <div className="row">
                        {productos.map((producto) => (
                            <div key={producto.id} className="col-md-4 col-lg-3 mb-3">

                                <Card
                                    className={`h-100 ${productoSeleccionado?.id === producto.id
                                        ? "border-primary shadow"
                                        : "border-0 shadow-sm"
                                        }`}
                                    role="button"
                                    onClick={() => {
                                        setProductoSeleccionado(producto);
                                        setVariantes([]);
                                        cargarVariantes(producto.id);
                                    }}
                                >

                                    <Card.Body>

                                        <div className="d-flex justify-content-between align-items-start">

                                            <h6 className="card-title">
                                                {producto.nombre}
                                            </h6>

                                            <Dropdown
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <Dropdown.Toggle
                                                    variant="light"
                                                    size="sm"
                                                >
                                                    ⋮
                                                </Dropdown.Toggle>

                                                <Dropdown.Menu align="end">

                                                    <Dropdown.Item
                                                        onClick={(e) => {
                                                            e.stopPropagation();

                                                            setProductoEditar(producto);

                                                            setProductoFormulario({
                                                                nombre: producto.nombre,
                                                                descripcion: producto.descripcion ?? "",
                                                                activo: producto.activo
                                                            });

                                                            setModoModalProducto("editar");
                                                            setMostrarModalProducto(true);
                                                        }}
                                                    >
                                                        Editar producto
                                                    </Dropdown.Item>

                                                </Dropdown.Menu>
                                            </Dropdown>

                                        </div>

                                        <p className="text-muted small mb-2">
                                            {producto.descripcion || "Sin descripción"}
                                        </p>


                                        {producto.activo ? (
                                            <span className="badge bg-success">
                                                Activo
                                            </span>
                                        ) : (
                                            <span className="badge bg-danger">
                                                Inactivo
                                            </span>
                                        )}


                                    </Card.Body>


                                </Card>

                            </div>
                        ))}
                    </div>
                )}

                {productoSeleccionado !== null && (
                    <div className="mt-4 pt-3 border-top">
                        {renderVariantes()}
                    </div>
                )}

            </div>
        );
    };



    const renderVariantes = () => {
        return (
            <div className="mt-4">

                <div className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                        <h5 className="mb-1">
                            Variantes de {productoSeleccionado?.nombre}
                        </h5>
                        <p className="text-muted mb-0">
                            Administra precios, existencias e imágenes.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => setMostrarModalVariante(true)}
                    >
                        + Agregar variante
                    </button>
                </div>

                {variantes.length === 0 ? (
                    <div className="text-center border rounded p-4">
                        <p className="text-muted mb-0">
                            Este producto todavía no tiene variantes.
                        </p>
                    </div>
                ) : (
                    <div className="row">
                        {variantes.map((variante) => (
                            <div key={variante.id} className="col-md-6 col-lg-4 mb-3">
                                <div className="card h-100 shadow-sm border-0">

                                    <div className="card-body">

                                        {variante.imagenes?.length > 0 ? (
                                            <div className="d-flex flex-wrap gap-2 mb-3">
                                                {variante.imagenes.map((imagen, index) => (
                                                    <img
                                                        key={index}
                                                        src={imagen}
                                                        alt={`Imagen de ${variante.sku}`}
                                                        className="rounded"
                                                        style={{
                                                            width: "80px",
                                                            height: "80px",
                                                            objectFit: "cover"
                                                        }}
                                                    />
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="bg-light rounded text-center p-4 mb-3">
                                                <span className="text-muted">
                                                    Sin imágenes
                                                </span>
                                            </div>
                                        )}

                                        <h6 className="mb-3">
                                            SKU: {variante.sku}
                                        </h6>

                                        <div className="d-flex justify-content-between mb-2">
                                            <span className="text-muted">Precio</span>
                                            <strong>{variante.precio} €</strong>
                                        </div>

                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                            <span className="text-muted">Stock</span>

                                            <div className="text-end">
                                                <strong className="me-2">{variante.stock}</strong>

                                                {variante.stock > 0 ? (
                                                    <span className="badge bg-success">Disponible</span>
                                                ) : (
                                                    <span className="badge bg-danger">Agotado</span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="border-top pt-3">
                                            <strong className="small">
                                                Características
                                            </strong>

                                            {variante.caracteristicas.map((caracteristica, index) => (
                                                <div
                                                    key={index}
                                                    className="small text-muted mt-1"
                                                >
                                                    {caracteristica.atributo}: {caracteristica.valor}
                                                </div>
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

    useEffect(() => {
        cargarCatalogos();
        cargarDashboard();
    }, []);

    return (
        <div className="container py-4">
            {renderHeader()}
            {renderEstadisticasDashboard()}
            {/* {renderProductosCarrusel()} */}
            {renderCategorias()}

            <CrearVarianteModal
                show={mostrarModalVariante}
                onClose={() => setMostrarModalVariante(false)}
                onConfirm={crearVariante}
                precio={precioProducto}
                setPrecio={setPrecioProducto}
                stock={stockProducto}
                setStock={setStockProducto}
                atributos={atributos}
                valores={valores}
                valoresSeleccionados={valoresSeleccionados}
                onSeleccionarValor={(atributoId, valorId) => {
                    setValoresSeleccionados((anteriores) => [
                        ...anteriores.filter(
                            (item) => item.tipo_producto_atributo_id !== atributoId
                        ),
                        {
                            tipo_producto_atributo_id: atributoId,
                            tipo_producto_atributo_valor_id: valorId
                        }
                    ]);
                }}
                imagenes={imagenesProducto}
                setImagenes={setImagenesProducto}
            />

            <ProductoModal
                show={mostrarModalProducto}
                modo={modoModalProducto}
                onClose={() => setMostrarModalProducto(false)}
                onConfirm={modoModalProducto === "crear" ? crearProducto : editarProducto}
                producto={productoFormulario}
                setProducto={setProductoFormulario}
            />

        </div>
    );
};

export default GestionProductosPage;