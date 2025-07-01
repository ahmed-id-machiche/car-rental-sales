import React, { useEffect, useState } from "react";
import { Modal, ModalHeader, ModalBody } from "reactstrap";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import axios from "axios";
import Swal from "sweetalert2";

// Stripe public key
const stripePromise = loadStripe(
  "pk_test_51RRFZLCTU33YTp3NFzfiRmCLx2XdT5266jYTy3kyNyQ2fhna0OaTHsF9n03euPGJ7OkLI5HpB3IcglDVVr6x1lWk00lGPVg1kn"
);

// Checkout form
const CheckoutForm = ({ onClose, clientSecret, itemId, type }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [cardholderName, setCardholderName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);

    const result = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.href,
        payment_method_data: {
          billing_details: {
            name: cardholderName,
          },
        },
      },
      redirect: "if_required",
    });

    if (result.error) {
      Swal.fire("Erreur", result.error.message, "error");
    } else if (result.paymentIntent?.status === "succeeded") {
      await axios.post(`http://127.0.0.1:8000/api/payment-confirmation/${type}/${itemId}`);
      Swal.fire("Paiement réussi", "Votre reçu est prêt", "success");

      const pdfUrl =
        type === "rent"
          ? `http://127.0.0.1:8000/api/rents/${itemId}/download-payment`
          : `http://127.0.0.1:8000/api/sells/${itemId}/download-payment`;

      const response = await axios.get(pdfUrl, { responseType: "blob" });
      const fileURL = window.URL.createObjectURL(new Blob([response.data], { type: "application/pdf" }));
      window.open(fileURL, "_blank");

      onClose(true);
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="d-flex justify-content-center">
      <div className="w-100" style={{ maxWidth: "420px" }}>
        <PaymentElement />
        <button
          className="btn btn-primary w-100 mt-3"
          type="submit"
          disabled={!stripe || loading}
        >
          {loading ? "Paiement en cours..." : "Payer"}
        </button>
      </div>
    </form>
  );
};

// Main modal component
const StripePaymentModal = ({ isOpen, toggle, amount, itemId, type }) => {
  const [clientSecret, setClientSecret] = useState("");
  const [paid, setPaid] = useState(null);

  useEffect(() => {
    if (!isOpen) return;

    const fetchPaymentIntent = async () => {
      try {
        const url =
          type === "rent"
            ? `http://127.0.0.1:8000/api/rents/${itemId}`
            : `http://127.0.0.1:8000/api/sells/${itemId}`;

        const res = await axios.get(url);
        if (res.data.paid === true || res.data.paid === 1 || res.data.paid === "1") {
          setPaid(true);
          Swal.fire("Déjà payé", `Ce ${type} a déjà été payé.`, "info");
          toggle();
          return;
        }

        const response = await axios.post("http://127.0.0.1:8000/api/create-payment-intent", {
          amount: amount,
          type: type,
          id: itemId,
        });

        setClientSecret(response.data.clientSecret);
        setPaid(false);
      } catch (err) {
        Swal.fire("Erreur", "Impossible de créer le paiement", "error");
      }
    };

    fetchPaymentIntent();
  }, [isOpen, amount, itemId, type, toggle]);

  const handleClose = (paidSuccess = false) => {
    if (paidSuccess) setPaid(true);
    toggle();
  };

  const appearance = {
    theme: "stripe",
    variables: {
      colorPrimary: "#0a2540",
      borderRadius: "8px",
      fontFamily: "Arial, sans-serif",
    },
    rules: {
      ".Input": {
        padding: "12px",
        border: "1px solid #ccc",
      },
      ".Label": {
        fontWeight: "500",
        marginBottom: "6px",
      },
      ".Block": {
        marginBottom: "16px",
      },
    },
  };

  const options = {
    clientSecret,
    appearance,
  };

  return (
    <Modal isOpen={isOpen} toggle={() => handleClose()}>
      <ModalHeader toggle={() => handleClose()}>Paiement sécurisé</ModalHeader>
      <ModalBody className="d-flex justify-content-center">
        {paid === null || !clientSecret ? (
          <p>Chargement...</p>
        ) : (
          <div className="w-100" style={{ maxWidth: "420px" }}>
            <Elements stripe={stripePromise} options={options}>
              <CheckoutForm
                onClose={handleClose}
                clientSecret={clientSecret}
                itemId={itemId}
                type={type}
              />
            </Elements>
          </div>
        )}
      </ModalBody>
    </Modal>
  );
};

export default StripePaymentModal;
