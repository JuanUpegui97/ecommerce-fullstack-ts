import React, { useState } from "react";
import { Modal, Form, Button } from "react-bootstrap";
import { gestionTipoProductoAtributoValores } from "../../../services/api";


interface CrearValorModalProps {
    show: boolean;
    onClose: () => void;
    onCreated: () => void;
    atributoId: number;
}

const CrearValorModal = ({
    show,
    onClose,
    onCreated,
    atributoId
}: CrearValorModalProps) => {

    const [valor, setValor] = useState("");

    const crearValor = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const nuevoValor = {
                valor
            };

            await gestionTipoProductoAtributoValores.create(
                atributoId,
                nuevoValor
            );

            onCreated();
            limpiarFormulario();
            onClose();

        } catch (error) {
            console.error("Error al crear valor:", error);
        }
    };

    const limpiarFormulario = () => {
        setValor("");
    };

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
                    Nuevo valor
                </Modal.Title>
            </Modal.Header>

            <Form onSubmit={crearValor}>
                <Modal.Body>
                    <Form.Group className="mb-3">
                        <Form.Label>
                            valor
                        </Form.Label>

                        <Form.Control
                            type="text"
                            placeholder="Ej : Azul"
                            value={valor}
                            onChange={(e) =>
                                setValor(e.target.value)
                            }
                        />

                    </Form.Group>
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
                        type="submit"
                    >
                        Crear valor
                    </Button>

                </Modal.Footer>
            </Form>
        </Modal>
    )
};

export default CrearValorModal;