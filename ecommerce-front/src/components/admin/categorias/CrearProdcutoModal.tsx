import { Button, Modal, Card } from "react-bootstrap";
import type { ValoresAtributosSeleccionados } from "../../../services/tipo_producto_atributo_valor";

export interface ProductoPreview {
    categoria: string;
    tipoProducto: string;
    nombre: string;
    descripcion: string;
    precio: number;
    stock: number;
    atributos: { nombre: string; valor: string; }[];
    imagen: File | null;
}

interface CrearProductoModalProps {
    show: boolean;
    onClose: () => void;
    onConfirm: () => void;
    producto: ProductoPreview;
}

const CrearProductoModal = ({ show, onClose, onConfirm, producto }: CrearProductoModalProps) => {


    return (

        <Modal
            show={show}
            onHide={onClose}
        >
            <Modal.Header closeButton>
                <Modal.Title>
                    Nuevo producto
                </Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Card className="mb-3">
                    <Card.Header>Información general</Card.Header>
                    <Card.Body>
                        <p><strong>Categoría:</strong> {producto.categoria}</p>
                        <p><strong>Tipo de producto:</strong> {producto.tipoProducto}</p>
                        <p><strong>Nombre:</strong> {producto.nombre}</p>
                        <p className="mb-0">
                            <strong>Descripción:</strong> {producto.descripcion || "Sin descripción"}
                        </p>
                    </Card.Body>
                </Card>

                <Card className="mb-3">
                    <Card.Header>Precio e inventario</Card.Header>
                    <Card.Body>
                        <p><strong>Precio:</strong> {producto.precio}</p>
                        <p className="mb-0"><strong>Stock inicial:</strong> {producto.stock}</p>
                    </Card.Body>
                </Card>

                <Card>
                    <Card.Header>Características seleccionadas</Card.Header>
                    <Card.Body>
                        {producto.atributos.map((atributo) => (
                            <p key={atributo.nombre}>
                                {atributo.nombre}
                                {" — "}
                                {atributo.valor}
                            </p>
                        ))}
                    </Card.Body>
                </Card>
            </Modal.Body>

            <Modal.Footer>

                <Button
                    variant="secondary"
                    type="button"
                    onClick={onClose}
                >
                    Cancelar
                </Button>

                <Button
                    variant="primary"
                    type="button"
                    onClick={onConfirm}
                >
                    Confirmar
                </Button>

            </Modal.Footer>

        </Modal>

    );

};

export default CrearProductoModal;