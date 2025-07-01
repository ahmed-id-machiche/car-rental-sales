import React, { useEffect, useState } from "react";
import axiosClient from "../../Contextt/axiosClient";
import {
  Table,
  Button,
  Form,
  Spinner,
  Image,
  Container,
  Row,
  Col,
  Modal,
} from "react-bootstrap";
import { FaTrash, FaFilePdf } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "../rents/rents.css";

const Rents = () => {
  const [rents, setRents] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [showDetails, setShowDetails] = useState(false);
  const [selectedRent, setSelectedRent] = useState(null);
  const [paymentFilter, setPaymentFilter] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [{ data: rentsData }, { data: usersData }] = await Promise.all([
          axiosClient.get("http://127.0.0.1:8000/api/rents"),
          axiosClient.get("http://127.0.0.1:8000/api/users"),
        ]);
        setRents(rentsData);
        setUsers(usersData);
      } catch (error) {
        console.error("Échec du chargement des données", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const deleteRent = async (id) => {
    try {
      await axiosClient.delete(`http://127.0.0.1:8000/api/rents/${id}`);
      setRents((prev) => prev.filter((r) => r.id !== id));
    } catch (e) {
      console.error("La suppression a échoué :", e);
    }
  };

  const today = new Date();

  const filteredRents = rents.filter((rent) => {
    // Normalize paid to number to avoid type mismatches
    const paidStatus = Number(rent.paid);

    // Payment filter check
    let matchesPayment = true;
    if (paymentFilter === "paid") matchesPayment = rent.paid === 1 || rent.paid === "1";
    else if (paymentFilter === "unpaid") matchesPayment = rent.paid === 0 || rent.paid === "0";


    // Filter by month if selected
    const rentalDate = new Date(rent.rental_date);
    const monthFilter = selectedMonth
      ? `${rentalDate.getFullYear()}-${String(rentalDate.getMonth() + 1).padStart(2, "0")}` === selectedMonth
      : true;

    // Filter by active/inactive
    const today = new Date();
    let activeStatusMatch = true;
    if (activeFilter === "active") {
      activeStatusMatch = !rent.return_date || new Date(rent.return_date) > today;
    } else if (activeFilter === "inactive") {
      activeStatusMatch = rent.return_date && new Date(rent.return_date) <= today;
    }



    // Final combined filter
    return monthFilter && activeStatusMatch && matchesPayment;
  });

  const totalRevenue = filteredRents.reduce((sum, rent) => sum + Number(rent.total), 0);

  const downloadPDF = () => {
    const params = new URLSearchParams();

    if (selectedMonth) params.append("month", selectedMonth);


    if (activeFilter) params.append("active", activeFilter === "active");

    if (paymentFilter === "paid") params.append("paid", "true");
    else if (paymentFilter === "unpaid") params.append("paid", "false");

    const url = `http://127.0.0.1:8000/api/rents/pdf?${params.toString()}`;
    window.open(url, "_blank");
  };


  const handleShowDetails = (rent) => {
    setSelectedRent(rent);
    setShowDetails(true);
  };

  if (loading)
    return (
      <div className="text-center my-5">
        <Spinner animation="border" variant="primary" />
        <div>Chargement...</div>
      </div>
    );

  return (
    <Container className="my-4">
      <Row className="mb-3 align-items-center flex-nowrap">
        <Col md={2}>
          <Form.Group controlId="monthFilter">
            <Form.Control
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
            />
          </Form.Group>
        </Col>

        <Col md={2}>
          <Form.Group controlId="activeFilter">
            <Form.Select
              value={activeFilter}
              onChange={(e) => setActiveFilter(e.target.value)}
            >
              <option value="all">Toutes les locations</option>
              <option value="active">Actives uniquement</option>
              <option value="inactive">Terminées uniquement</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={2} sm={4} className="mb-0">
          <Form.Select
            value={paymentFilter}
            onChange={(e) => setPaymentFilter(e.target.value)}
          >
            <option value="all">Tous les paiements</option>
            <option value="paid">Payé</option>
            <option value="unpaid">Non payé</option>
          </Form.Select>
        </Col>

        <Col md={2} >
          <Button variant="success" onClick={downloadPDF}>
            <FaFilePdf className="me-2" /> Exporter en PDF
          </Button>
        </Col>
      </Row>

      <Table striped bordered hover responsive>
        <thead>
        <tr>
          <th>ID</th>
          <th>Photo</th>
          <th>Marque</th>
          <th>Prix</th>
          <th>Nom</th>
          <th>Téléphone</th>
          <th>Date de location</th>
          <th>Date de retour</th>
          <th>Total</th>
          <th>Actions</th>
        </tr>
        </thead>
        <tbody>
        {filteredRents.length === 0 ? (
          <tr>
            <td colSpan="10" className="text-center">
              Aucune location trouvée
            </td>
          </tr>
        ) : (
          filteredRents.map((rent) => (
            <tr key={rent.id}>
              <td>{rent.id}</td>
              <td>
                <Image
                  src={`http://localhost:8000/images/${rent.img}`}
                  alt="Voiture"
                  width={80}
                  height={60}
                  style={{ objectFit: "cover", borderRadius: "4px" }}
                  rounded
                />
              </td>
              <td>{rent.brand}</td>
              <td>{rent.price} MAD</td>
              <td>{rent.lastname}</td>
              <td>{rent.telephone}</td>
              <td>{rent.rental_date}</td>
              <td>{rent.return_date || "Active"}</td>
              <td>{rent.total} MAD</td>
              <td>
                <Button
                  variant="info"
                  size="sm"
                  className="me-2"
                  onClick={() => handleShowDetails(rent)}
                >
                  Détails
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => deleteRent(rent.id)}
                  title="Supprimer"
                >
                  <FaTrash />
                </Button>
              </td>
            </tr>
          ))
        )}
        </tbody>
      </Table>

      <h5 className="text-end mt-3">
        Revenu total : <span className="text-success">{totalRevenue} MAD</span>
      </h5>

      {/* Détails Modal */}
      <Modal show={showDetails} onHide={() => setShowDetails(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Détails de la location</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedRent && (
            <>
              <p>
                <strong>Marque :</strong> {selectedRent.brand}
              </p>
              <p>
                <strong>Nom :</strong> {selectedRent.firstname} {selectedRent.lastname}
              </p>
              <p>
                <strong>Téléphone :</strong> {selectedRent.telephone}
              </p>
              <p>
                <strong>Prix :</strong> {selectedRent.price} MAD
              </p>
              <p>
                <strong>Statut de paiement :</strong> {selectedRent.paid ? "Payé" : "Non payé"}
              </p>
              <p>
                <strong>Retour :</strong>{" "}
                {selectedRent.return_date
                  ? `Retournée le ${new Date(selectedRent.return_date).toLocaleDateString()}`
                  : "Non retournée"}
              </p>
              <Image
                src={`http://localhost:8000/images/${selectedRent.img}`}
                alt="Voiture"
                fluid
                rounded
                className="mt-2"
              />
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDetails(false)}>
            Fermer
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Rents;
