
import { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import type { CategoriaCatalogoDTO } from "../../../services/categoria";

interface CategoriasCatalogoModalProps {
    show: boolean;
    onClose: () => void;
    onSelectCategoria: (categoria: CategoriaCatalogoDTO) => void;
    categorias: CategoriaCatalogoDTO[];
}

const CategoriasCatalogoModal = ({
    show,
    onClose,
    onSelectCategoria,
    categorias
}: CategoriasCatalogoModalProps) => {

    const [searchTerm, setSearchTerm] = useState('');

    const categoriasFiltradas = categorias.filter(categoria =>
        categoria.nombre.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <Modal
            show={show}
            onHide={onClose}
            centered
            backdrop="static"
            size="lg"
        >
            <Modal.Header closeButton>
                <Modal.Title>
                    Todas las categorías
                </Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Form.Group controlId="searchCategoria">
                    <Form.Control
                        type="text"
                        placeholder="Buscar categoría..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </Form.Group>

                <div className="categorias-lista mt-3">
                    {categoriasFiltradas.map((categoria) => (
                        <div
                            key={categoria.id}
                            className="categoria-item"
                            onClick={() => {
                                onSelectCategoria(categoria);
                                onClose();
                            }}
                        >
                            <img
                                src={categoria.imagen_url || '/images/default-category.jpg'}
                                alt={categoria.nombre}
                            />

                            <div className="categoria-info">
                                <h5>{categoria.nombre}</h5>
                                <span>Explorar categoría</span>
                            </div>

                            <span className="categoria-flecha">›</span>
                        </div>
                    ))}
                </div>
            </Modal.Body>

            <Modal.Footer>
                <Button
                    variant="secondary"
                    onClick={onClose}
                >
                    Cerrar
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default CategoriasCatalogoModal;
