
import { Button, Modal, Form } from "react-bootstrap";

interface CrearProductoModalProps {
    show: boolean;
    onClose: () => void;
    onConfirm: () => void;
    nombre: string;
    descripcion: string;
    setNombre: (valor: string) => void;
    setDescripcion: (valor: string) => void;
}

const CrearProductoModal = ({
    show,
    onClose,
    onConfirm,
    nombre,
    descripcion,
    setNombre,
    setDescripcion
}: CrearProductoModalProps) => {

    return (
        <Modal show={show} onHide={onClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>Crear producto</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>Nombre del producto</Form.Label>
                        <Form.Control
                            type="text"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            placeholder="Ej: Camisa manga larga"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Descripción</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            placeholder="Descripción del producto"
                        />
                    </Form.Group>
                </Form>
            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={onClose}>
                    Cancelar
                </Button>

                <Button variant="primary" onClick={onConfirm}>
                    Crear producto
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default CrearProductoModal;
