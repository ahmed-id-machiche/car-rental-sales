import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import axiosClient from "../Contextt/axiosClient";
import Swal from "sweetalert2";
import { useStateContext } from '../Contextt/ContexteProvide';
import { Container, Row, Col } from 'reactstrap';
import Helmet from '../components/Helmet/Helmet';

const CarDetails = () => {
  const { carName, mode } = useParams();
  const navigate = useNavigate();
  const { user, token } = useStateContext();
  const decodedName = decodeURIComponent(carName);
  const [carDetails, setCarDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [rentalDate, setRentalDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setCarDetails(null);
    setLoading(true);
    setError(null);
    const fetchCarDetails = async () => {
      try {
        const query = mode ? `?mode=${mode}` : '';
        const response = await axiosClient.get(
          `http://127.0.0.1:8000/api/cars-by-name/${encodeURIComponent(carName)}`
      );
        setCarDetails(response.data);
      } catch (err) {
        setError(err.response?.data?.message || err.message || "Échec du chargement des détails de la voiture");
      } finally {
        setLoading(false);
      }
    };
    fetchCarDetails();
  }, [decodedName, mode, token, user]);


  if (loading) return <Container className="py-5 text-center"><h4>Chargement...</h4></Container>;
  if (error) return <Container className="py-5 text-center text-danger"><h4>{error}</h4></Container>;
  if (!carDetails) return <Container className="py-5 text-center"><h4>Voiture non trouvée</h4></Container>;

  const handleRentSubmit = async (e) => {
    e.preventDefault();

    if (!rentalDate || !returnDate) {
      return Swal.fire({ icon: "error", title: "Dates manquantes", text: "Veuillez sélectionner les dates de location et de retour." });
    }

    const start = new Date(rentalDate);
    const end = new Date(returnDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (start < today) {
      return Swal.fire({ icon: "error", title: "Date invalide", text: "La date de location ne peut pas être dans le passé." });
    }

    if (end <= start) {
      return Swal.fire({ icon: "error", title: "Date de retour invalide", text: "La date de retour doit être après la date de location." });
    }

    const rentDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const totalPrice = carDetails.price * rentDays;

    const formData = {
      rental_date: rentalDate,
      return_date: returnDate,
      price: totalPrice,
      user_id: user.id,
      car_id: carDetails.id,
    };

    try {
      setSubmitting(true);
      await axiosClient.post(`http://127.0.0.1:8000/api/rents`, formData);
      Swal.fire({ icon: "success", title: "Location réussie", text: `Vous avez loué la voiture pour ${rentDays} jour(s).` });
      setTimeout(() => navigate('/profile'), 500);
    } catch (err) {
      Swal.fire({ icon: "error", title: "Échec de la location", text: err.response?.data?.message || err.message || "Une erreur est survenue." });
    } finally {
      setSubmitting(false);
    }
  };

  const handleBuySubmit = async (e) => {
    e.preventDefault();

    const today = new Date().toISOString().split("T")[0];

    const formData = {
      purchase_date: today,
      price: carDetails.price,
      user_id: user.id,
      car_id: carDetails.id,
    };

    try {
      setSubmitting(true);
      await axiosClient.post(`http://127.0.0.1:8000/api/sells`, formData);
      Swal.fire({ icon: "success", title: "Achat réussi", text: `Vous avez acheté la voiture pour ${carDetails.price} MAD.` });
      setTimeout(() => navigate('/profile'), 600);
    } catch (error) {
      Swal.fire({ icon: "error", title: "Échec de l'achat", text: error.response?.data?.message || "Une erreur est survenue." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Helmet title={carDetails.carName || "Détails de la voiture"}>
      <section className="car-details">
        <Container>
          <Row>
            <Col lg="6" className="mb-5 mb-lg-0">
              <div className="car__img-container">
                <img
                  src={
                    carDetails?.img
                      ? `http://127.0.0.1:8000/images/${carDetails?.img}?v=${carDetails?.id}`
                      : "/default-car.jpg"
                  }
                  alt={carDetails.carName}
                  className="w-100 rounded"
                  onError={(e) => {
                    e.target.src = "/default-car.jpg";
                  }}
                />
              </div>
            </Col>

            <Col lg="6">
              <div className="car__info">
                <h2 className="section__title">{carDetails.carName}</h2>

                <div className="d-flex align-items-center gap-5 mb-4">
                  <h6 className="rent__price fw-bold fs-4">
                    {carDetails.price}.00 DH {mode === "rent" ? "/ Jour" : ""}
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

                {/* === Formulaire de location === */}
                {mode === "rent" && (
                  <div className="mt-4">
                    <h5 className="fw-bold mb-3">Louez cette voiture</h5>
                    <form onSubmit={handleRentSubmit}>
                      <div className="mb-3">
                        <label htmlFor="rentalDate" className="form-label">Date de location</label>
                        <input
                          type="date"
                          id="rentalDate"
                          className="form-control"
                          value={rentalDate}
                          onChange={(e) => setRentalDate(e.target.value)}
                          required
                          min={new Date().toISOString().split("T")[0]}
                        />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="returnDate" className="form-label">Date de retour</label>
                        <input
                          type="date"
                          id="returnDate"
                          className="form-control"
                          value={returnDate}
                          onChange={(e) => setReturnDate(e.target.value)}
                          required
                          min={rentalDate || new Date().toISOString().split("T")[0]}
                        />
                      </div>

                      <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={submitting}
                      >
                        {submitting ? "Traitement..." : "Louer maintenant"}
                      </button>
                    </form>
                  </div>
                )}

                {/* === Formulaire d'achat === */}
                {mode === "buy" && (
                  <div className="mt-4">
                    <h5 className="fw-bold mb-3">Achetez cette voiture</h5>
                    <form onSubmit={handleBuySubmit}>
                      {/* No date input shown */}
                      <button
                        type="submit"
                        className="btn btn-success w-100"
                        disabled={submitting}
                      >
                        {submitting ? "Traitement..." : `Acheter pour ${carDetails.price} MAD`}
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default CarDetails;
