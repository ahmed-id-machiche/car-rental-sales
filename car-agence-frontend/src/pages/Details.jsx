import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import axiosClient from "../Contextt/axiosClient";
import Swal from "sweetalert2";
import { useStateContext } from '../Contextt/ContexteProvide';
import { Container, Row, Col } from 'reactstrap';
import Helmet from '../components/Helmet/Helmet';

const Details = () => {
  const { carName, mode } = useParams();
  const navigate = useNavigate();
  const { user, token } = useStateContext();
  const [carDetails, setCarDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);



  useEffect(() => {
    const fetchCarDetails = async () => {
      try {
        const query = mode ? `?mode=${mode}` : '';
        const response = await axiosClient.get(`http://127.0.0.1:8000/api/cars-by-name/${encodeURIComponent(carName)}`);

        setCarDetails(response.data);
      } catch (err) {
        setError(err.response?.data?.message || err.message || "Échec du chargement des détails de la voiture");
      } finally {
        setLoading(false);
      }
    };
    fetchCarDetails();
  }, [carName, token, user]);
  if (loading) return <Container className="py-5 text-center"><h4>Chargement...</h4></Container>;
  if (error) return <Container className="py-5 text-center text-danger"><h4>{error}</h4></Container>;
  if (!carDetails) return <Container className="py-5 text-center"><h4>Voiture non trouvée</h4></Container>;

  return (
    <Helmet title={carDetails.carName || "Détails de la voiture"}>
      <section className="car-details">
        <Container>
          <Row>
            <Col lg="6" className="mb-5 mb-lg-0">
              <div className="car__img-container">
                <img
                  src={carDetails?.img ? `http://127.0.0.1:8000/images/${carDetails?.img}` : "/default-car.jpg"}
                  alt={carDetails.carName}
                  className="w-100 rounded"
                  onError={(e) => { e.target.src = "/default-car.jpg"; }}
                />
              </div>
            </Col>

            <Col lg="6">
              <div className="car__info">
                <h2 className="section__title">{carDetails.carName}</h2>

                <div className="d-flex align-items-center gap-5 mb-4">
                  <h6 className="rent__price fw-bold fs-4">
                    {carDetails.price}.00 DH
                  </h6>
                  <span className="d-flex align-items-center gap-2">
                    <span style={{ color: "#f9a826" }}>
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className="ri-star-s-fill"></i>
                      ))}
                    </span>
                    ({carDetails.rating} évaluations)
                  </span>
                </div>

                <p className="section__description">{carDetails.description}</p>

                <div className="mt-4">
                  <h5 className="mb-3 fw-bold">Spécifications</h5>
                  <Row>
                    <Col md="6" className="mb-3">
                      <div className="d-flex align-items-center gap-2">
                        <i className="ri-community-line" style={{ color: "#f9a826" }}></i>
                        <span>Marque : {carDetails.brand}</span>
                      </div>
                    </Col>
                    <Col md="6" className="mb-3">
                      <div className="d-flex align-items-center gap-2">
                        <i className="ri-roadster-line" style={{ color: "#f9a826" }}></i>
                        <span>Modèle : {carDetails.model}</span>
                      </div>
                    </Col>
                    <Col md="6" className="mb-3">
                      <div className="d-flex align-items-center gap-2">
                        <i className="ri-dashboard-3-line" style={{ color: "#f9a826" }}></i>
                        <span>Vitesse : {carDetails.speed}</span>
                      </div>
                    </Col>
                    <Col md="6" className="mb-3">
                      <div className="d-flex align-items-center gap-2">
                        <i className="ri-settings-2-line" style={{ color: "#f9a826" }}></i>
                        <span>Transmission : {carDetails.automatic}</span>
                      </div>
                    </Col>
                    <Col md="6" className="mb-3">
                      <div className="d-flex align-items-center gap-2">
                        <i className="ri-map-pin-line" style={{ color: "#f9a826" }}></i>
                        <span>GPS : {carDetails.gps}</span>
                      </div>
                    </Col>
                    <Col md="6" className="mb-3">
                      <div className="d-flex align-items-center gap-2">
                        <i className="ri-wheelchair-line" style={{ color: "#f9a826" }}></i>
                        <span>Places : {carDetails.seatType}</span>
                      </div>
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default Details;
