import React, { useState, useEffect } from "react";
import axiosClient from "../../Contextt/axiosClient";
import { FaTrash, FaFilePdf, FaEye, FaArchive } from "react-icons/fa";
import {
  Table,
  Button,
  Form,
  Spinner,
  Image,
  Row,
  Col,
  Container,
  Modal,
} from "react-bootstrap";

const Sells = () => {
  const [sells, setSells] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("all");

  const [showModal, setShowModal] = useState(false);
  const [selectedSell, setSelectedSell] = useState(null);

  useEffect(() => {
    const fetchSells = async () => {
      try {
        const { data } = await axiosClient.get("http://127.0.0.1:8000/api/sells");
        setSells(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchSells();
  }, []);

  const deleteSell = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cette vente ?")) return;
    try {
      await axiosClient.delete(`http://127.0.0.1:8000/api/sells/${id}`);
      setSells((prev) => prev.filter((sell) => sell.id !== id));
    } catch (error) {
      console.error(error);
    }
  };
  const handleViewSell = (sell) => {
    setSelectedSell(sell);
    setShowModal(true);
  };

  const filteredSells = sells.filter((sell) => {
    let matchesPayment = true;
    if (paymentFilter === "paid") matchesPayment = sell.paid === 1 || sell.paid === "1";
    else if (paymentFilter === "unpaid") matchesPayment = sell.paid === 0 || sell.paid === "0";

    const purchaseDate = new Date(sell.purchase_date);
    const monthYear = `${purchaseDate.getFullYear()}-${String(purchaseDate.getMonth() + 1).padStart(2, "0")}`;
    const matchesMonth = selectedMonth ? monthYear === selectedMonth : true;
    return matchesMonth && matchesPayment;
  });

  const totalRevenue = filteredSells.reduce((sum, sell) => sum + Number(sell.price), 0);

  const downloadPDF = () => {
    const params = new URLSearchParams();
    if (selectedMonth) params.append("month", selectedMonth);
    if (paymentFilter && paymentFilter !== "all") params.append("paid", paymentFilter === "paid");
    const url = `http://127.0.0.1:8000/api/sells/pdf?${params.toString()}`;
    window.open(url, "_blank");
  };

  if (loading)
    return (
      <div className="text-center my-5">
        <Spinner animation="border" role="status" />
        <span className="ms-2">Chargement...</span>
      </div>
    );

  return (
    <Container className="my-4">
      <Row className="mb-3 align-items-center">
        <Col md={2} sm={6} className="mb-2 mb-sm-0">
          <Form.Control
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          />
        </Col>

        <Col md={3} sm={6} className="mb-2 mb-sm-0">
          <Form.Select
            value={paymentFilter}
            onChange={(e) => setPaymentFilter(e.target.value)}
          >
            <option value="all">Tous les paiements</option>
            <option value="paid">Payé</option>
            <option value="unpaid">Non payé</option>
          </Form.Select>
        </Col>

        <Col md={2} sm={6} className="mb-2 mb-sm-0">
          <Button variant="success" onClick={downloadPDF}>
            <FaFilePdf className="me-2" />
            Exporter en PDF
          </Button>
        </Col>
      </Row>

      <Table striped bordered hover responsive>
        <thead>
        <tr>
          <th>ID</th>
          <th>Photo</th>
          <th>Marque</th>
          <th>Prix (MAD)</th>
          <th>Nom</th>
          <th>Téléphone</th>
          <th>Date de vente</th>
          <th>Total (MAD)</th>
          <th>Actions</th>
        </tr>
        </thead>
        <tbody>
        {filteredSells.length === 0 ? (
          <tr>
            <td colSpan="9" className="text-center">
              Aucune vente trouvée
            </td>
          </tr>
        ) : (
          filteredSells.map((sell) => (
            <tr key={sell.id}>
              <td>{sell.id}</td>
              <td>
                <Image
                  src={`http://localhost:8000/images/${sell.img}`}
                  alt="Voiture"
                  width={80}
                  height={60}
                  rounded
                  style={{ objectFit: "cover" }}
                  loading="lazy"
                />
              </td>
              <td>{sell.brand}</td>
              <td>{sell.price}</td>
              <td>{sell.lastname}</td>
              <td>{sell.telephone}</td>
              <td>
                {sell.purchase_date
                  ? new Date(sell.purchase_date).toLocaleDateString()
                  : "N/A"}
              </td>
              <td>{sell.price}</td>
              <td className="d-flex gap-1">
                <Button
                  variant="info"
                  size="sm"
                  className="me-2"
                  onClick={() => handleViewSell(sell)}
                >
                  Détails
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => deleteSell(sell.id)}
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

      {/* MODAL FOR DETAILS */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Détails de la vente</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedSell && (
            <>
              <p><strong>Marque :</strong> {selectedSell.brand}</p>
              <p><strong>Nom :</strong> {selectedSell.firstname} {selectedSell.lastname}</p>
              <p><strong>Téléphone :</strong> {selectedSell.telephone}</p>
              <p><strong>Prix :</strong> {selectedSell.price} MAD</p>
              <p><strong>Date :</strong> {new Date(selectedSell.purchase_date).toLocaleDateString()}</p>
              <p><strong>Statut de paiement :</strong> {selectedSell.paid ? "Payé" : "Non payé"}</p>
              <Image
                src={`http://localhost:8000/images/${selectedSell.img}`}
                alt="Voiture"
                fluid
                rounded
                className="mt-2"
              />
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Fermer
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Sells;
