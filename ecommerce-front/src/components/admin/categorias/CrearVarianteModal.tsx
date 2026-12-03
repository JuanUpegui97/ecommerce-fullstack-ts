
import { Button, Modal, Form } from "react-bootstrap";

interface CrearVarianteModalProps {
    show: boolean;
    onClose: () => void;
    onConfirm: () => void;
    precio: number;
    stock: number;
    atributos: any[];
    valores: any[];
    valoresSeleccionados: any[];
    onSeleccionarValor: (atributoId: number, valorId: number) => void;
    imagenes: File[];
    setPrecio: (valor: number) => void;
    setStock: (valor: number) => void;
    setImagenes: (archivos: File[]) => void;
}

const CrearVarianteModal = ({
    show,
    onClose,
    onConfirm,
    precio,
    stock,
    atributos,
    valores,
    valoresSeleccionados,
    onSeleccionarValor,
    imagenes,
    setPrecio,
    setStock,
    setImagenes
}: CrearVarianteModalProps) => {

    const agregarImagenes = (archivos: FileList | null) => {
        if (!archivos) return;

        setImagenes([
            ...imagenes,
            ...Array.from(archivos)
        ]);
    };

    const eliminarImagen = (index: number) => {
        setImagenes(imagenes.filter((_, i) => i !== index));
    };

    return (
        <Modal show={show} onHide={onClose} centered size="lg">
            <Modal.Header closeButton>
                <Modal.Title>Agregar variante</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Form>
                    <div className="row">
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Precio (€)</Form.Label>
                                <Form.Control
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={precio}
                                    onChange={(e) => setPrecio(Number(e.target.value))}
                                />
                            </Form.Group>
                        </div>

                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Stock</Form.Label>
                                <Form.Control
                                    type="number"
                                    min="0"
                                    value={stock}
                                    onChange={(e) => setStock(Number(e.target.value))}
                                />
                            </Form.Group>
                        </div>
                    </div>

                    <h6 className="mb-3">Características</h6>

                    <div className="row">
                        {atributos.map((atributo) => (
                            <div key={atributo.id} className="col-md-6 mb-3">
                                <Form.Group>
                                    <Form.Label>{atributo.nombre}</Form.Label>

                                    <Form.Select
                                        value={
                                            valoresSeleccionados.find(
                                                (item) => item.tipo_producto_atributo_id === atributo.id
                                            )?.tipo_producto_atributo_valor_id ?? ""
                                        }
                                        onChange={(e) =>
                                            onSeleccionarValor(
                                                atributo.id,
                                                Number(e.target.value)
                                            )
                                        }
                                    >
                                        <option value="">
                                            Seleccionar {atributo.nombre}
                                        </option>

                                        {valores
                                            .filter(
                                                (valor) =>
                                                    valor.tipo_producto_atributo_id === atributo.id
                                            )
                                            .map((valor) => (
                                                <option key={valor.id} value={valor.id}>
                                                    {valor.valor}
                                                </option>
                                            ))}
                                    </Form.Select>
                                </Form.Group>
                            </div>
                        ))}
                    </div>

                    <hr />

                    <Form.Group className="mb-3">
                        <Form.Label>Imágenes de la variante</Form.Label>

                        <Form.Control
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => {
                                const input = e.currentTarget as HTMLInputElement;
                                agregarImagenes(input.files);
                                input.value = "";
                            }}
                        />

                        <Form.Text className="text-muted">
                            Puedes seleccionar varias imágenes o agregarlas en diferentes momentos.
                        </Form.Text>

                        {imagenes.length > 0 && (
                            <div className="mt-3">
                                <p className="fw-semibold">
                                    Imágenes seleccionadas ({imagenes.length})
                                </p>

                                <div className="d-flex flex-wrap gap-3">
                                    {imagenes.map((imagen, index) => (
                                        <div key={`${imagen.name}-${index}`}>
                                            <img
                                                src={URL.createObjectURL(imagen)}
                                                alt={`Imagen ${index + 1}`}
                                                style={{
                                                    width: "120px",
                                                    height: "120px",
                                                    objectFit: "cover",
                                                    borderRadius: "8px"
                                                }}
                                            />

                                            <p className="text-muted mt-1 mb-1">
                                                {imagen.name}
                                            </p>

                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                onClick={() => eliminarImagen(index)}
                                            >
                                                Eliminar
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </Form.Group>
                </Form>
            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={onClose}>
                    Cancelar
                </Button>

                <Button variant="primary" onClick={onConfirm}>
                    Crear variante
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default CrearVarianteModal;
