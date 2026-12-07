import { Button, Modal, Form } from "react-bootstrap";
import type { ProductoFormularioDTO } from "../../../services/tipos_productos";

interface ProductoModalProps {
    show: boolean;
    modo: "crear" | "editar";
    onClose: () => void;
    onConfirm: () => void;
    producto: ProductoFormularioDTO;
    setProducto: (producto: ProductoFormularioDTO) => void;
}

const ProductoModal = ({
    show,
    modo,
    onClose,
    onConfirm,
    producto,
    setProducto
}: ProductoModalProps) => {

    return (
        <Modal show={show} onHide={onClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>
                    {modo === "crear" ? "Crear producto" : "Editar producto"}
                </Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>Nombre del producto</Form.Label>
                        <Form.Control
                            type="text"
                            value={producto.nombre}
                            onChange={(e) =>
                                setProducto({ ...producto, nombre: e.target.value })
                            }
                            placeholder="Ej: Camisa manga larga"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Descripción</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            value={producto.descripcion}
                            onChange={(e) =>
                                setProducto({ ...producto, descripcion: e.target.value })
                            }
                            placeholder="Descripción del producto"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Check
                            type="checkbox"
                            label="Activo"
                            checked={producto.activo}
                            onChange={(e) =>
                                setProducto({ ...producto, activo: e.target.checked })
                            }
                        />
                    </Form.Group>
                </Form>
            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={onClose}>
                    Cancelar
                </Button>

                <Button variant="primary" onClick={onConfirm}>
                    {modo === "crear" ? "Crear producto" : "Guardar cambios"}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default ProductoModal;