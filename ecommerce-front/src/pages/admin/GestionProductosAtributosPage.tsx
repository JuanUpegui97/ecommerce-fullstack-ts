import React, { useEffect, useState } from 'react';
import { Button, Card, Table, Form, Dropdown } from 'react-bootstrap';
import type { TipoProductoAtributo } from "../../services/tipo_producto_atributo";
import type { TiposProductos } from '../../services/tipos_productos';
import { gestionTipoProductoAtributos, gestionTipoProductoAtributoValores, gestionTiposProductos } from '../../services/api';
import CrearAtributoModal from '../../components/admin/categorias/CrearAtributoModal';
import type { TipoProductoAtributoValor } from '../../services/tipo_producto_atributo_valor';
import CrearValorModal from '../../components/admin/categorias/CrearValorModal';


const GestionProductosAtributosPage = () => {

    const [tiposProductos, setTiposProductos] = useState<TiposProductos[]>([]);
    const [tipoProductoSeleccionado, setTipoProductoSeleccionado] = useState<number>(0);
    const [atributos, setAtributos] = useState<TipoProductoAtributo[]>([]);
    const [atributoSeleccionado, setAtributoSeleccionado] = useState<number>(0);
    const [valorSeleccionado, setValorSeleccionado] = useState<number>(0);
    const [valores, setValores] = useState<TipoProductoAtributoValor[]>([]);
    const [loading, setLoading] = useState(false);
    const [mostrarModal, setMostrarModal] = useState(false);
    const [mostrarModalValor, setMostrarModalValor] = useState(false);
    const [mostrarModalEditarValor, setMostrarModalEditarValor] = useState(false);



    const cargarData = async () => {

        try {

            setLoading(true);

            const tipos = await gestionTiposProductos.getAll();

            setTiposProductos(tipos.data);

        } catch (error) {
            console.error('Error al cargar consultorios:', error);

        } finally {
            setLoading(false);
        }

    }

    const cargarAtributos = async (tipoProductoId: number) => {
        try {
            const respuesta = await gestionTipoProductoAtributos.getAll(tipoProductoId);
            setAtributos(respuesta.data);
        } catch (error) {
            console.error("Error al cargar atributos:", error);
        }
    };

    const cargarAtributosValores = async (tipoProductoAtributoId: number) => {
        try {
            const respuesta = await gestionTipoProductoAtributoValores.getAll(tipoProductoAtributoId);
            setValores(respuesta.data);
        } catch (error) {
            console.error("Error al cargar valores:", error);
        }
    };

    const renderTiposProductos = () => {
        return (
            <Card className="mb-4">
                <Card.Body>
                    <Form.Group>
                        <Form.Label>
                            Tipo de producto
                        </Form.Label>

                        <Form.Select
                            value={tipoProductoSeleccionado}
                            onChange={(e) => {
                                const id = Number(e.target.value);

                                setTipoProductoSeleccionado(id);

                                if (id !== 0) {
                                    cargarAtributos(id);
                                } else {
                                    setAtributos([]);
                                }
                            }}
                        >
                            <option value={0}>
                                Seleccione un tipo de producto
                            </option>

                            {tiposProductos.map((tipoProducto) => (
                                <option
                                    key={tipoProducto.id}
                                    value={tipoProducto.id}
                                >
                                    {tipoProducto.nombre}
                                </option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </Card.Body>
            </Card>
        );
    };

    const renderProductoAtributos = () => {
        return (
            <Card>
                <Card.Body>

                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <div>
                            <h5 className="mb-1">
                                Atributos
                            </h5>
                        </div>

                        <Dropdown>
                            <Dropdown.Toggle
                                variant="light"
                                size="sm"
                            >
                                ⋮
                            </Dropdown.Toggle>

                            <Dropdown.Menu>
                                <Dropdown.Item
                                    onClick={() => setMostrarModal(true)}
                                    disabled={tipoProductoSeleccionado === 0}
                                >
                                    Crear
                                </Dropdown.Item>

                                <Dropdown.Item
                                    disabled={tipoProductoSeleccionado === 0}
                                >
                                    Eliminar
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>

                    {tipoProductoSeleccionado === 0 ? (
                        <p className="text-muted">
                            Selecciona un tipo de producto para ver sus atributos.
                        </p>
                    ) : atributos.length === 0 ? (
                        <p className="text-muted">
                            Este tipo de producto no tiene atributos configurados.
                        </p>
                    ) : (
                        <Table striped hover responsive>
                            <thead>
                                <tr>
                                    <th>Atributo / Valor</th>
                                    <th className="text-end">Acciones</th>
                                </tr>
                            </thead>

                            <tbody>
                                {atributos.map((atributo) => (
                                    <React.Fragment key={atributo.id}>

                                        <tr>
                                            <td
                                                onClick={() => {
                                                    setAtributoSeleccionado(atributo.id);
                                                    cargarAtributosValores(atributo.id);
                                                }}
                                                style={{ cursor: "pointer" }}
                                            >
                                                <strong className="text-primary">
                                                    {atributo.nombre}
                                                </strong>
                                            </td>

                                            <td className="text-end">
                                                <Dropdown>
                                                    <Dropdown.Toggle
                                                        variant="light"
                                                        size="sm"
                                                    >
                                                        ⋮
                                                    </Dropdown.Toggle>

                                                    <Dropdown.Menu>
                                                        <Dropdown.Item
                                                            onClick={() => {
                                                                setAtributoSeleccionado(atributo.id);
                                                                setMostrarModalValor(true);
                                                            }}
                                                        >
                                                            Crear
                                                        </Dropdown.Item>

                                                        <Dropdown.Item>
                                                            Eliminar
                                                        </Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </td>
                                        </tr>

                                        {atributoSeleccionado === atributo.id &&
                                            valores.map((valor) => (
                                                <tr key={valor.id}>
                                                    <td className="ps-4">
                                                        {valor.valor}
                                                    </td>

                                                    <td className="text-end">
                                                        <Dropdown>
                                                            <Dropdown.Toggle
                                                                variant="light"
                                                                size="sm"
                                                            >
                                                                ⋮
                                                            </Dropdown.Toggle>

                                                            <Dropdown.Menu>
                                                                <Dropdown.Item
                                                                    onClick={() => {
                                                                        setValorSeleccionado(valor.id);
                                                                        setMostrarModalEditarValor(true);
                                                                    }}
                                                                >
                                                                    Editar
                                                                </Dropdown.Item>

                                                                <Dropdown.Item>
                                                                    Eliminar
                                                                </Dropdown.Item>
                                                            </Dropdown.Menu>
                                                        </Dropdown>
                                                    </td>
                                                </tr>
                                            ))}

                                    </React.Fragment>
                                ))}
                            </tbody>
                        </Table>
                    )}

                </Card.Body>
            </Card>
        );
    };

    useEffect(() => {

        cargarData();

    }, []);


    return (
        <>
            <div className="container py-4">
                {renderTiposProductos()}
                {renderProductoAtributos()}

                <CrearAtributoModal
                    show={mostrarModal}
                    onClose={() => setMostrarModal(false)}
                    onCreated={() => cargarAtributos(tipoProductoSeleccionado)}
                    tipoProductoId={tipoProductoSeleccionado}
                />

                <CrearValorModal
                    show={mostrarModalValor}
                    onClose={() => setMostrarModalValor(false)}
                    onCreated={() => cargarAtributosValores(atributoSeleccionado)}
                    atributoId={atributoSeleccionado}
                />
            </div>
        </>
    );
};

export default GestionProductosAtributosPage;