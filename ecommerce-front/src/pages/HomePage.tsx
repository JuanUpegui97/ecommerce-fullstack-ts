import React, { useEffect, useState } from 'react';
import { gestionCategorias, gestionProductos } from '../services/api';
import { Container, Row, Col, Card, Button, Carousel } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import type { ProductoCatalogoDTO } from '../services/productos';
import type { CategoriaCatalogoDTO } from '../services/categoria';
import CategoriasCatalogoModal from '../components/admin/categorias/CategoriasCatalogoModal';

const HomePage: React.FC = () => {


  const [productosCatalogo, setProductosCatalogo] = useState<ProductoCatalogoDTO[]>([]);
  const [categoriasCatalogo, setCategoriasCatalogo] = useState<CategoriaCatalogoDTO[]>([]);
  const [showCategoriasModal, setShowCategoriasModal] = useState(false);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<CategoriaCatalogoDTO | null>(null);
  const [loading, setLoading] = useState(false);
  const { addToCart } = useCart();


  const cargarCategoriaCatalogo = async () => {

    try {

      setLoading(true);

      const respuesta = await gestionCategorias.getCategoriasCatalogo();

      setCategoriasCatalogo(respuesta.data);

      console.log('Categorías cargadas:', respuesta.data);

    } catch (error) {

      console.error('Error al cargar categorías:', error);

    } finally {

      setLoading(false);

    }
  };

  const cargarProductos = async () => {
    try {

      setLoading(true);

      const respuesta = await gestionProductos.getAll();

      setProductosCatalogo(respuesta.data);

      console.log('Productos cargados:', respuesta.data);

    } catch (error) {
      console.error('Error al cargar consultorios:', error);

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {

    cargarCategoriaCatalogo();

    cargarProductos();

  }, []);

  return (

    <Container className="mt-4">

      {/* SECCIÓN 1: PRESENTACIÓN */}

      <Carousel
        className="mb-5"
        fade
        interval={3000}
        pause="hover"
      >

        <Carousel.Item interval={8000}>
          <div
            className="position-relative overflow-hidden rounded-4 shadow"
            style={{ height: '400px' }}
          >
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
              alt="Nuestra tienda"
              className="w-100 h-100"
              style={{ objectFit: 'cover' }}
            />

            <div
              className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-start p-5 text-white"
              style={{
                background: 'linear-gradient(90deg, rgba(0,0,0,0.75), rgba(0,0,0,0.1))'
              }}
            >
              <h1 className="display-4 fw-bold">
                Todo lo que necesitas,
                <br />
                en un solo lugar.
              </h1>

              <p className="fs-5 mt-3">
                Descubre nuestra colección de productos.
              </p>

              <Button variant="light" size="lg" className="mt-3">
                Explorar productos
              </Button>
            </div>
          </div>
        </Carousel.Item>


        <Carousel.Item interval={8000}>

          <div
            className="position-relative overflow-hidden rounded-4 shadow"
            style={{ height: '400px' }}>

            <img
              src="https://images.unsplash.com/photo-1503602642458-232111445657"
              alt="Ofertas especiales"
              className="w-100 h-100"
              style={{ objectFit: 'cover' }}
            />

            <div
              className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-start p-5 text-white"
              style={{
                background: 'linear-gradient(90deg, rgba(0,0,0,0.75), rgba(0,0,0,0.1))'
              }}
            >
              <h1 className="display-4 fw-bold">
                Ofertas especiales
                <br />
                cada semana.
              </h1>

              <p className="fs-5 mt-3">
                No te pierdas nuestras promociones exclusivas.
              </p>

              <Button variant="light" size="lg" className="mt-3">
                Ver ofertas
              </Button>
            </div>
          </div>

        </Carousel.Item>

      </Carousel>

      {/* CATEGORÍAS */}
      <div className="mb-5">

        <h2 className="fw-bold mb-4">
          Explora nuestras categorías
        </h2>

        <div className="categorias-grid">
          {categoriasCatalogo.slice(0, 4).map((categoria, index) => (
            <Card
              key={categoria.id}
              className={`categoria-card categoria-${index + 1}`}
            >
              <Card.Img
                src={categoria.imagen_url || '/images/default-category.jpg'}
                alt={categoria.nombre}
              />

              <Card.ImgOverlay>
                <Card.Title>{categoria.nombre}</Card.Title>
              </Card.ImgOverlay>
            </Card>
          ))}
        </div>

        <div className="text-center mt-4">
          <Button
            variant="outline-dark"
            className="rounded-pill px-4"
            onClick={() => setShowCategoriasModal(true)}
          >
            Ver todas las categorías
            <i className="bi bi-arrow-right ms-2"></i>
          </Button>
        </div>

      </div>

      <CategoriasCatalogoModal
        show={showCategoriasModal}
        onClose={() => setShowCategoriasModal(false)}
        onSelectCategoria={setCategoriaSeleccionada}
        categorias={categoriasCatalogo}
      />

      {/* CATÁLOGO DE PRODUCTOS */}
      <div className="mb-5">

        <h2 className="fw-bold mb-4">
          Todos nuestros productos
        </h2>

        <Row>
          {productosCatalogo.map((producto) => (
            <Col key={producto.id} xs={12} sm={6} md={4} lg={3} className="mb-4">

              <Card className="h-100 shadow-sm border-0">

                <Card.Img
                  variant="top"
                  src={producto.url || "https://placehold.co/600x400?text=No+Image"}
                  style={{ height: '220px', objectFit: 'cover' }}
                  onError={(e) => {
                    e.currentTarget.src = "https://placehold.co/600x400?text=No+Image";
                  }}
                />

                <Card.Body>
                  <Card.Title>{producto.nombre}</Card.Title>

                  <Card.Text className="fw-bold">
                    Desde ${producto.precio}
                  </Card.Text>

                  <Button variant="dark" className="w-100">
                    Ver producto
                  </Button>
                </Card.Body>

              </Card>
            </Col>
          ))}
        </Row>

      </div>

    </Container>

  );

};

export default HomePage;