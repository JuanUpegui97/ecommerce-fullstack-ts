import { useEffect, useState } from 'react';
import { gestionCategorias, gestionDashboard, gestionProductos, gestionTipoProductoAtributos, gestionTipoProductoAtributoValores, gestionTiposProductos, gestionVariantes } from '../../services/api';
import type { Categoria } from '../../services/categoria';
import type { ProductoDTO, ProductoFormularioDTO, TiposProductos } from '../../services/tipos_productos';
import type { TipoProductoAtributo } from '../../services/tipo_producto_atributo';
import type { TipoProductoAtributoValor, ValoresAtributosSeleccionados } from '../../services/tipo_producto_atributo_valor';
import type { CrearVarianteDTO, VarianteDTO, VarianteFormularioDTO, VarianteImagenDTO } from '../../services/variantes';
import type { EstadisticasDashboard, ProductoDashboard } from '../../services/dashboard';
import { Card, Dropdown } from 'react-bootstrap';
import ProductoModal from '../../components/admin/categorias/ProductoModal';
import VarianteModal from '../../components/admin/categorias/VarianteModal';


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


    // FORMULARIOS

    // Producto
    const [productoFormulario, setProductoFormulario] = useState<ProductoFormularioDTO>({
        nombre: "",
        descripcion: "",
        activo: true
    });

    // Variante
    const [varianteFormulario, setVarianteFormulario] = useState<VarianteFormularioDTO>({
        stock: 0,
        precio: 0,
        activo: true
    });

    // IMÁGENES DE LA VARIANTE

    const [imagenesExistentes, setImagenesExistentes] = useState<VarianteImagenDTO[]>([]);

    // MODALES

    const [mostrarModalVariante, setMostrarModalVariante] = useState(false);
    const [mostrarModalProducto, setMostrarModalProducto] = useState(false);


    // PRODUCTO: CREACIÓN Y EDICIÓN

    const [productoEditar, setProductoEditar] = useState<ProductoDTO | null>(null);
    const [modoModalProducto, setModoModalProducto] = useState<"crear" | "editar">("crear");


    // VARIANTE: CREACIÓN Y EDICIÓN

    const [varianteEditar, setVarianteEditar] = useState<VarianteDTO | null>(null);
    const [modoModalVariante, setModoModalVariante] = useState<"crear" | "editar">("crear");


    // IMÁGENES

    const [imagenesProducto, setImagenesProducto] = useState<File[]>([]);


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

            console.log("Variantes cargadas:", respuesta.data);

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

            console.log ("estadisticas",responseEstadisticas.data);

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

            if (tipoProductoSeleccionado) {
                await cargarProductos(tipoProductoSeleccionado);
            }

            await cargarDashboard();

            cerrarModalProducto();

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

            if (tipoProductoSeleccionado) {
                await cargarProductos(tipoProductoSeleccionado);
            }

            await cargarDashboard();

            cerrarModalProducto();

        } catch (error) {
            console.error("Error al editar el producto:", error);
        }
    };

    const cerrarModalProducto = () => {
        setProductoFormulario({
            nombre: "",
            descripcion: "",
            activo: true
        });

        setProductoEditar(null);
        setMostrarModalProducto(false);
    };

    const crearVariante = async () => {
        try {
            if (!productoSeleccionado) return;

            const data: CrearVarianteDTO = {
                stock: varianteFormulario.stock,
                precio: varianteFormulario.precio,
                activo: varianteFormulario.activo,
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

            if (imagenesProducto.length > 0) {
                await gestionVariantes.subirImagenes(
                    varianteId,
                    imagenesProducto
                );
            }

            await cargarDashboard();

            await cargarVariantes(productoSeleccionado.id);

            cerrarModalVariante();

        } catch (error) {
            console.error("Error al crear la variante:", error);
        }
    };

    const editarVariante = async () => {
        if (!varianteEditar || !productoSeleccionado) return;

        try {
            // Identificar imágenes eliminadas
            const imagenesEliminar = varianteEditar.imagenes.filter(
                (imagenOriginal) =>
                    !imagenesExistentes.some(
                        (imagenActual) => imagenActual.id === imagenOriginal.id
                    )
            );

            console.log("Imágenes a eliminar:", imagenesEliminar);

            // Eliminar imágenes existentes
            for (const imagen of imagenesEliminar) {
                await gestionVariantes.eliminarImagen(
                    varianteEditar.id,
                    imagen.id,
                    imagen.public_id
                );
            }

            console.log("Activo:", varianteFormulario.activo);
            console.log("Formulario:", varianteFormulario);

            // Actualizar datos de la variante
            await gestionVariantes.update(varianteEditar.id, {
                stock: varianteFormulario.stock,
                precio: varianteFormulario.precio,
                activo: varianteFormulario.activo,
                caracteristicas: valoresSeleccionados.map((item) => ({
                    tipo_producto_atributo_valor_id:
                        item.tipo_producto_atributo_valor_id
                }))
            });

            // Subir imágenes nuevas
            if (imagenesProducto.length > 0) {
                await gestionVariantes.subirImagenes(
                    varianteEditar.id,
                    imagenesProducto
                );
            }

            await cargarVariantes(productoSeleccionado.id);

            await cargarDashboard();

            cerrarModalVariante();

        } catch (error) {
            console.error("Error al editar la variante:", error);
        }
    };

    const cerrarModalVariante = () => {
        setVarianteFormulario({
            stock: 0,
            precio: 0,
            activo: true
        });

        setValoresSeleccionados([]);
        setImagenesProducto([]);
        setImagenesExistentes([]);
        setVarianteEditar(null);
        setModoModalVariante("crear");
        setMostrarModalVariante(false);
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
                                <Card>
                                    <div className="card-body">

                                        {/* Encabezado y opciones */}
                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                            <h6 className="mb-0">
                                                SKU: {variante.sku}
                                            </h6>

                                            <Dropdown align="end">
                                                <Dropdown.Toggle
                                                    variant="light"
                                                    size="sm"
                                                    className="border-0"
                                                >
                                                    <i className="bi bi-three-dots-vertical"></i>
                                                </Dropdown.Toggle>

                                                <Dropdown.Menu>
                                                    <Dropdown.Item
                                                        onClick={(e) => {
                                                            e.stopPropagation();

                                                            setVarianteEditar(variante);

                                                            setImagenesExistentes(variante.imagenes);

                                                            setVarianteFormulario({
                                                                stock: variante.stock,
                                                                precio: Number(variante.precio),
                                                                activo: variante.activo
                                                            });

                                                            console.log("Variante a editar:", variante.activo);

                                                            setValoresSeleccionados(
                                                                variante.caracteristicas.flatMap((caracteristica) => {
                                                                    const atributo = atributos.find(
                                                                        (item) => item.nombre === caracteristica.atributo
                                                                    );

                                                                    if (!atributo) return [];

                                                                    const valor = valores.find(
                                                                        (item) =>
                                                                            item.tipo_producto_atributo_id === atributo.id &&
                                                                            item.valor === caracteristica.valor
                                                                    );

                                                                    if (!valor) return [];

                                                                    return [{
                                                                        tipo_producto_atributo_id: atributo.id,
                                                                        tipo_producto_atributo_valor_id: valor.id
                                                                    }];
                                                                })
                                                            );

                                                            setModoModalVariante("editar");
                                                            setMostrarModalVariante(true);
                                                        }}
                                                    >
                                                        Editar variante
                                                    </Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>

                                        {/* Imágenes */}
                                        {variante.imagenes?.length > 0 ? (
                                            <div className="d-flex flex-wrap gap-2 mb-3">
                                                {variante.imagenes.map((imagen, index) => (
                                                    <img
                                                        key={index}
                                                        src={imagen.url}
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

                                        {/* Precio */}
                                        <div className="d-flex justify-content-between mb-2">
                                            <span className="text-muted">Precio</span>
                                            <strong>{variante.precio} €</strong>
                                        </div>

                                        {/* Stock */}
                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                            <span className="text-muted">Stock</span>

                                            <div className="text-end">
                                                <strong className="me-2">
                                                    {variante.stock}
                                                </strong>

                                            </div>
                                        </div>

                                        {/* Estado */}
                                        <div className="d-flex justify-content-between mb-3">
                                            <span className="text-muted">Estado</span>

                                            {variante.activo ? (
                                                <span className="badge bg-success">Activa</span>
                                            ) : (
                                                <span className="badge bg-secondary">Inactiva</span>
                                            )}
                                        </div>

                                        {/* Características */}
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
                                </Card>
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

            <VarianteModal
                show={mostrarModalVariante}
                modo={modoModalVariante}
                onClose={() => cerrarModalVariante()}
                onConfirm={modoModalVariante === "crear" ? crearVariante : editarVariante}
                variante={varianteFormulario}
                setVariante={setVarianteFormulario}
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
                setImagenesExistentes={setImagenesExistentes}
                imagenesExistentes={imagenesExistentes}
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