
import { Button, Modal, Form } from "react-bootstrap";
import type { VarianteFormularioDTO, VarianteImagenDTO } from "../../../services/variantes";

interface VarianteModalProps {
    show: boolean;
    modo: "crear" | "editar";
    onClose: () => void;
    onConfirm: () => void;
    variante: VarianteFormularioDTO;
    setVariante: (variante: VarianteFormularioDTO) => void;
    atributos: any[];
    valores: any[];
    valoresSeleccionados: any[];
    onSeleccionarValor: (atributoId: number, valorId: number) => void;
    imagenes: File[];
    setImagenes: (archivos: File[]) => void;
    imagenesExistentes: VarianteImagenDTO[];
    setImagenesExistentes: (imagenes: VarianteImagenDTO[]) => void;
}

const VarianteModal = ({
    show,
    modo,
    onClose,
    onConfirm,
    variante,
    setVariante,
    atributos,
    valores,
    valoresSeleccionados,
    onSeleccionarValor,
    imagenes,
    setImagenes,
    imagenesExistentes,
    setImagenesExistentes
}: VarianteModalProps) => {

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

    const eliminarImagenExistente = (index: number) => {
        setImagenesExistentes(imagenesExistentes.filter((_, i) => i !== index));
    };

    return (
        <Modal show={show} onHide={onClose} centered size="lg">
            <Modal.Header closeButton>
                <Modal.Title>
                    {modo === "crear" ? "Agregar variante" : "Editar variante"}
                </Modal.Title>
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
                                    value={variante.precio}
                                    onChange={(e) =>
                                        setVariante({
                                            ...variante,
                                            precio: Number(e.target.value)
                                        })
                                    }
                                />
                            </Form.Group>
                        </div>

                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Stock</Form.Label>
                                <Form.Control
                                    type="number"
                                    min="0"
                                    value={variante.stock}
                                    onChange={(e) =>
                                        setVariante({
                                            ...variante,
                                            stock: Number(e.target.value)
                                        })
                                    }
                                />
                            </Form.Group>
                        </div>
                    </div>

                    <Form.Group className="mb-3">
                        <Form.Check
                        
                            type="switch"
                            label="Variante activa"
                            checked={variante.activo}
                            onChange={(e) =>
                                setVariante({
                                    ...variante,
                                    activo: e.target.checked
                                })
                            }
                        />
                    </Form.Group>

                    <hr />

                    <h6 className="mb-3">Características</h6>

                    <div className="row">
                        {atributos.map((atributo) => (
                            <div key={atributo.id} className="col-md-6 mb-3">
                                <Form.Group>
                                    <Form.Label>{atributo.nombre}</Form.Label>

                                    <Form.Select
                                        value={
                                            valoresSeleccionados.find(
                                                (item) =>
                                                    item.tipo_producto_atributo_id === atributo.id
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

                        {imagenesExistentes.length > 0 && (
                            <div className="mb-3">


                                <div className="d-flex flex-wrap gap-3">
                                    {imagenesExistentes.map((imagen, index) => (
                                        <div key={imagen.id} className="position-relative">
                                            <img
                                                src={imagen.url}
                                                alt={`Imagen existente ${index + 1}`}
                                                style={{
                                                    width: "80px",
                                                    height: "80px",
                                                    objectFit: "cover"
                                                }}
                                            />

                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                onClick={() => eliminarImagenExistente(index)}
                                            >
                                                -
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}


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
                                                -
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
                    {modo === "crear" ? "Crear variante" : "Guardar cambios"}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default VarianteModal;
