import React, { useEffect, useState } from "react";
import { Container, Row, Col, Modal, ModalHeader, ModalBody, Table } from "reactstrap";
import axiosClient from "../Contextt/axiosClient";
import { useStateContext } from "../Contextt/ContexteProvide";
import Swal from "sweetalert2";
import StripePaymentModal from "../Contextt/StripePaymentModal";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/profile.css";

function Profile() {
  const { user, setUser, token, setToken, adminToken, setAdminToken } = useStateContext();
  const [rents, setRents] = useState([]);
  const [sells, setSells] = useState([]);
  const [editData, setEditData] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentInfo, setPaymentInfo] = useState({ amount: 0, id: null, type: "", firstname: "" });

  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [pendingDownload, setPendingDownload] = useState({ id: null, type: "", price: 0 });

  const [pendingPayments, setPendingPayments] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("locations");

  // Helper to fetch pending payments from backend
  const fetchPendingPayments = async () => {
    if (!user?.id) return;
    try {
      const { data } = await axiosClient.get(`/pending-payments/user/${user.id}`);
      setPendingPayments(data);
    } catch (error) {
      console.error("Failed to fetch pending payments", error);
    }
  };

  useEffect(() => {
    fetchPendingPayments();

    // Poll every 10 seconds for updated payment statuses
    const interval = setInterval(fetchPendingPayments, 10000);

    return () => clearInterval(interval); // Cleanup on unmount
  }, [user]);

  useEffect(() => {
    const param = new URLSearchParams(location.search).get("tab");
    setActiveTab(param || "locations");
  }, [location.search]);

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  useEffect(() => {
    if (user?.id) {
      axiosClient.get(`http://127.0.0.1:8000/api/my-rents/${user.id}`)
        .then(({ data }) => setRents(data))
        .catch(console.error);

      axiosClient.get(`http://127.0.0.1:8000/api/my-sells/${user.id}`)
        .then(({ data }) => setSells(data))
        .catch(console.error);
    }
  }, [user]);

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    setAdminToken(null);
    sessionStorage.removeItem("USER");
    sessionStorage.removeItem("ACCESS_TOKEN");
    sessionStorage.removeItem("ADMIN_TOKEN");
    navigate("/login");
  };

  const deleteRent = async (id) => {
    const result = await Swal.fire({
      title: "Êtes-vous sûr ?",
      text: "Vous ne pourrez peut-être plus louer cette voiture.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Oui, supprimer !",
      cancelButtonText: "Annuler",
    });

    if (result.isConfirmed) {
      await axiosClient.delete(`http://127.0.0.1:8000/api/rents/${id}`);
      setRents((prev) => prev.filter((rent) => rent.id !== id));
      Swal.fire("Supprimé !", "", "success");
    }
  };

  const deleteSell = async (id) => {
    const result = await Swal.fire({
      title: "Êtes-vous sûr ?",
      text: "Vous ne pourrez peut-être plus acheter cette voiture.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Oui, supprimer !",
      cancelButtonText: "Annuler",
    });

    if (result.isConfirmed) {
      await axiosClient.delete(`http://127.0.0.1:8000/api/sells/${id}`);
      setSells((prev) => prev.filter((sell) => sell.id !== id));
      Swal.fire("Supprimé !", "", "success");
    }
  };

  const update = async (updated) => {
    try {
      const { data: updatedFromBackend } = await axiosClient.put(
        `http://127.0.0.1:8000/api/rents/${updated.id}`, updated
      );
      const car = updatedFromBackend.cars;
      if (!car) return;

      const updatedRent = {
        ...updatedFromBackend,
        brand: car.brand,
        model: car.model,
        gearbox: car.gearbox,
        fuel_type: car.fuel_type,
        daily_price: car.daily_price,
        img: car.img,
      };

      setRents((prevRents) =>
        prevRents.map((rent) => (rent.id === updated.id ? updatedRent : rent))
      );
    } catch (error) {
      console.error("Update failed", error);
    }
  };

  const editRent = async (id) => {
    try {
      const { data } = await axiosClient.get(`http://127.0.0.1:8000/api/my-rents/edit/${id}`);
      setEditData(data);
      setShowEditModal(true);
    } catch {
      Swal.fire("Erreur", "Impossible de charger les données de location", "error");
    }
  };

  const saveEditedRent = () => {
    update(editData);
    setShowEditModal(false);
  };

  const handleDownloadRequest = (item, type) => {
    setPendingDownload({ id: item.id, type, price: 0 });
    setShowPaymentForm(true);
  };

  const handlePayment = (item, type) => {
    setPaymentInfo({
      amount: item.price,
      id: item.id,
      type,
      firstname: item.firstname,
    });
    setPaymentModalOpen(true);
  };

  // Helper to find pending payment for an item and type
  const getPendingPaymentForItem = (item, type) => {
    return pendingPayments.find(
      (pp) => pp.item_id === item.id && pp.type === type
    );
  };

  // Download PDF only if approved
  const downloadPdf = async (itemId, type) => {
    try {
      const userId = user?.id;

      const response = await axiosClient.get(`/download-pdf/${type}/${itemId}?user_id=${userId}`, {
        responseType: "blob",
      });

      const file = new Blob([response.data], { type: "application/pdf" });
      const fileURL = URL.createObjectURL(file);

      // Open PDF in new tab
      window.open(fileURL);
    } catch (error) {
      Swal.fire("Erreur", "Impossible de télécharger le PDF.", "error");
    }
  };



  const renderRentTable = () => (
    <Table striped bordered hover responsive>
      <thead>
      <tr>
        <th>Photo</th>
        <th>Voiture</th>
        <th>Prix</th>
        <th>Location</th>
        <th>Retour</th>
        <th>Actions</th>
        <th>Devis status</th>
      </tr>
      </thead>
      <tbody>
      {rents.length === 0 ? (
        <tr><td colSpan="7" className="text-center">Aucune location</td></tr>
      ) : rents.map((row) => {
        const pending = getPendingPaymentForItem(row, "rent");

        return (
          <tr key={row.id}>
            <td>
              <img
                src={`http://localhost:8000/images/${row.img}`}
                alt="Voiture"
                width={80}
                height={60}
                style={{ objectFit: "cover", borderRadius: "4px" }}
              />
            </td>
            <td>{row.brand} - {row.model}</td>
            <td>{row.price} MAD</td>
            <td>{row.rental_date}</td>
            <td>{row.return_date}</td>
            <td>
              <button
                className="btn btn-sm btn-success me-1"
                onClick={() => handlePayment(row, "rent")}
                title="Payer"
              >
                <i className="ri-bank-card-line"></i>
              </button>


              {/* Download button only if approved */}
              {pending && pending.status === "approved" ? (
                <button
                  className="btn btn-sm btn-primary me-1"
                  onClick={() => downloadPdf(row.id, "rent")}
                  title="Télécharger PDF"
                >
                  <i className="ri-download-cloud-fill"></i>
                </button>
              ) : (
                // If not approved, show button to request or view pending price
                <button
                  className="btn btn-sm btn-primary me-1"
                  onClick={() => handleDownloadRequest(row, "rent")}
                  title="Proposer un prix"
                >
                  <i className="ri-download-cloud-fill"></i>
                </button>
              )}

              <button
                className="btn btn-sm btn-warning me-1"
                onClick={() => editRent(row.id)}
                title="Modifier location"
              >
                <i className="ri-edit-2-fill"></i>
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => deleteRent(row.id)}
                title="Supprimer location"
              >
                <i className="ri-delete-bin-fill"></i>
              </button>
            </td>
            <td style={{ whiteSpace: "nowrap" }}>
              {pending && pending.status === "approved" && (
                <span className="text-success">Offre accepté</span>
              )}
              {pending && pending.status === "rejected" && (
                <span className="text-danger">Offre rejetée par admin</span>
              )}
              {pending && pending.status === "edited" && (
                <span className="text-warning">
      Offre modifiée par admin : {pending.price} MAD
    </span>
              )}
              {pending && pending.status === "pending" && (
                <span className="text-info">Offre en attente</span>
              )}
              {!pending && <span className="text-muted">Aucune offre</span>}
            </td>
          </tr>
        );
      })}
      </tbody>
    </Table>
  );

  const renderSellTable = () => (
    <Table striped bordered hover responsive>
      <thead>
      <tr>
        <th>Photo</th>
        <th>Voiture</th>
        <th>Prix</th>
        <th>Date d'achat</th>
        <th>Actions</th>
        <th>Devis status</th>
      </tr>
      </thead>
      <tbody>
      {sells.length === 0 ? (
        <tr><td colSpan="6" className="text-center">Aucun achat</td></tr>
      ) : sells.map((row) => {
        const pending = getPendingPaymentForItem(row, "sell");

        return (
          <tr key={row.id}>
            <td>
              <img
                src={`http://localhost:8000/images/${row.img}`}
                alt="Voiture"
                width={80}
                height={60}
                style={{ objectFit: "cover", borderRadius: "4px" }}
              />
            </td>
            <td>{row.brand} - {row.model}</td>
            <td>{row.price} MAD</td>
            <td>{row.purchase_date}</td>
            <td>
              <button
                className="btn btn-sm btn-success me-1"
                onClick={() => handlePayment(row, "sell")}
                title="Payer"
              >
                <i className="ri-bank-card-line"></i>
              </button>

              {pending && pending.status === "approved" ? (
                <button
                  className="btn btn-sm btn-primary me-1"
                  onClick={() => downloadPdf(row.id, "sell")}
                  title="Télécharger PDF"
                >
                  <i className="ri-download-cloud-fill"></i>
                </button>
              ) : (
                <button
                  className="btn btn-sm btn-primary me-1"
                  onClick={() => handleDownloadRequest(row, "sell")}
                  title="Proposer un prix"
                >
                  <i className="ri-download-cloud-fill"></i>
                </button>
              )}

              <button
                className="btn btn-sm btn-danger"
                onClick={() => deleteSell(row.id)}
                title="Supprimer achat"
              >
                <i className="ri-delete-bin-fill"></i>
              </button>
            </td>
            <td style={{ whiteSpace: "nowrap" }}>
              {pending && pending.status === "approved" && (
                <span className="text-success">Offre accepté</span>
              )}
              {pending && pending.status === "rejected" && (
                <span className="text-danger">Offre rejetée par admin</span>
              )}
              {pending && pending.status === "edited" && (
                <span className="text-warning">
      Offre modifiée par admin : {pending.price} MAD
    </span>
              )}
              {pending && pending.status === "pending" && (
                <span className="text-info">Offre en attente</span>
              )}
              {!pending && <span className="text-muted">Aucune offre</span>}
            </td>
          </tr>
        );
      })}
      </tbody>
    </Table>
  );

  return (
    <Container fluid className="profile-container">
      <Row>
        <Col>
          {activeTab === "achats" ? renderSellTable() : renderRentTable()}
        </Col>
      </Row>

      <StripePaymentModal
        isOpen={paymentModalOpen}
        toggle={() => setPaymentModalOpen(false)}
        amount={paymentInfo.amount}
        itemId={paymentInfo.id}
        type={paymentInfo.type}
        firstname={paymentInfo.firstname}
      />

      <Modal isOpen={showEditModal} toggle={() => setShowEditModal(false)}>
        <ModalHeader toggle={() => setShowEditModal(false)}>Modifier Location</ModalHeader>
        <ModalBody>
          {editData && (
            <>
              <div className="mb-3">
                <label>Date de location</label>
                <input
                  type="date"
                  className="form-control"
                  value={editData.rental_date}
                  onChange={(e) => setEditData({ ...editData, rental_date: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label>Date de retour</label>
                <input
                  type="date"
                  className="form-control"
                  value={editData.return_date}
                  onChange={(e) => setEditData({ ...editData, return_date: e.target.value })}
                />
              </div>
              <button className="btn btn-primary" onClick={saveEditedRent}>
                Enregistrer
              </button>
            </>
          )}
        </ModalBody>
      </Modal>

      <Modal isOpen={showPaymentForm} toggle={() => setShowPaymentForm(false)}>
        <ModalHeader toggle={() => setShowPaymentForm(false)}>Saisir le montant</ModalHeader>
        <ModalBody>
          <label>Montant proposé</label>
          <input
            type="number"
            className="form-control mb-3"
            value={pendingDownload.price}
            onChange={(e) => setPendingDownload({ ...pendingDownload, price: e.target.value })}
          />
          <button
            className="btn btn-primary"
            onClick={async () => {
              try {
                const endpoint = pendingDownload.type === "rent"
                  ? "/pending-payment-rent"
                  : "/pending-payment-sell";

                await axiosClient.post(endpoint, {
                  item_id: pendingDownload.id,
                  price: pendingDownload.price,
                  status: "pending",
                  user_id: user.id,
                  type: pendingDownload.type,
                });

                Swal.fire("Enregistré", "Paiement en attente de validation.", "success");
                setShowPaymentForm(false);

                // Refresh pending payments immediately
                fetchPendingPayments();
              } catch (error) {
                Swal.fire("Erreur", "Échec de l'envoi.", "error");
              }
            }}
          >
            Envoyer au gestionnaire
          </button>
        </ModalBody>
      </Modal>
    </Container>
  );
}

export default Profile;
