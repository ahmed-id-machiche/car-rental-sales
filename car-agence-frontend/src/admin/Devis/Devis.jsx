import React, { useEffect, useState } from "react";
import axiosClient from "../../Contextt/axiosClient";
import { Table, Button, Modal, ModalHeader, ModalBody, Input } from "reactstrap";
import Swal from "sweetalert2";

const Devis = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [currentPayment, setCurrentPayment] = useState(null);
  const [newPrice, setNewPrice] = useState("");

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    setLoading(true);
    try {
      const { data } = await axiosClient.get("/pending-payments");
      setPayments(data);
    } catch (error) {
      Swal.fire("Erreur", "Impossible de charger les paiements en attente", "error");
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = (payment) => {
    setCurrentPayment(payment);
    setNewPrice(payment.price);
    setEditModalOpen(true);
  };

  const approvePayment = async (paymentId, priceToApprove) => {
    try {
      await axiosClient.put(`/validate-payment/${paymentId}`, {
        price: priceToApprove,
        status: "approved",
        // Optionally, send type if backend needs it (your backend currently doesn't use it here)
      });
      Swal.fire("Succès", "Paiement approuvé", "success");
      fetchPayments(); // Refresh list after update
      setEditModalOpen(false);
    } catch (error) {
      Swal.fire("Erreur", "Impossible d’approuver le paiement", "error");
    }
  };


  const rejectPayment = async (paymentId) => {
    try {
      await axiosClient.post(`/reject-payments/${paymentId}`);
      Swal.fire("Succès", "Paiement rejeté", "success");
      fetchPayments();
    } catch {
      Swal.fire("Erreur", "Impossible de rejeter le paiement", "error");
    }
  };

  return (
    <div>
      <h1>Gestion des paiements en attente</h1>
      {loading ? (
        <p>Chargement...</p>
      ) : (
        <Table striped responsive bordered>
          <thead>
          <tr>
            <th>ID</th>
            <th>Type</th>
            <th>Prix proposé</th>
            <th>Utilisateur</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
          </thead>
          <tbody>
          {payments.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center">Aucun paiement en attente</td>
            </tr>
          ) : (
            payments.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.type === "rent" ? "Location" : "Achat"}</td>
                <td>{p.price} MAD</td>
                <td>{p.user.lastname || p.user.firstname }</td>
                <td>{p.status}</td>
                <td>
                  {p.status === "pending" ? (
                    <>
                      <Button
                        color="success"
                        size="sm"
                        className="me-2"
                        onClick={() => openEditModal(p)}
                      >
                        Approuver / Modifier
                      </Button>
                      <Button
                        color="danger"
                        size="sm"
                        onClick={() => rejectPayment(p.id)}
                      >
                        Rejeter
                      </Button>
                    </>
                  ) : (
                    <span className="text-muted">Traitée</span>
                  )}
                </td>
              </tr>
            ))
          )}
          </tbody>
        </Table>
      )}

      {/* Modal to approve/edit price */}
      <Modal isOpen={editModalOpen} toggle={() => setEditModalOpen(false)}>
        <ModalHeader toggle={() => setEditModalOpen(false)}>Approuver / Modifier Prix</ModalHeader>
        <ModalBody>
          {currentPayment && (
            <>
              <p>
                <strong>Type :</strong>{" "}
                {currentPayment.type === "rent" ? "Location" : "Achat"}
              </p>
              <p>
                <strong>Prix proposé :</strong> {currentPayment.price} MAD
              </p>
              <label>Nouveau prix (ou garder celui proposé) :</label>
              <Input
                type="number"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                min="0"
              />
              <Button
                color="primary"
                className="mt-3"
                onClick={() => approvePayment(currentPayment.id, newPrice)}
              >
                Confirmer l'approbation
              </Button>
            </>
          )}
        </ModalBody>
      </Modal>
    </div>
  );
};

export default Devis;
