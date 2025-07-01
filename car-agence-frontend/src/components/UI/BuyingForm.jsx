import React, { useState } from 'react';
import { Form, FormGroup } from 'reactstrap';
import Swal from 'sweetalert2';
import axiosClient from '../../Contextt/axiosClient';
import { useStateContext } from '../../Contextt/ContexteProvide';
import jsPDF from 'jspdf';
import '../../styles/booking-form.css';

const BuyingForm = ({ carId, price }) => {
  const { user, token } = useStateContext();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    purchaseDate: '',
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const generatePDF = (data) => {
    const doc = new jsPDF();
    doc.text("Car Purchase Receipt", 20, 20);
    doc.text(`Name: ${data.firstName} ${data.lastName}`, 20, 30);
    doc.text(`Email: ${data.email}`, 20, 40);
    doc.text(`Phone: ${data.phone}`, 20, 50);
    doc.text(`Purchase Date: ${data.purchaseDate}`, 20, 60);
    doc.text(`Total Price: ${price} MAD`, 20, 70);
    doc.save("purchase_receipt.pdf");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      return Swal.fire({
        icon: "error",
        title: "Unauthorized",
        text: "You must be logged in to buy.",
      });
    }

    if (!formData.purchaseDate) {
      return Swal.fire({
        icon: "error",
        title: "Missing Date",
        text: "Please select a purchase date.",
      });
    }

    const purchaseData = {
      user_id: user.id,
      car_id: carId,
      price: price,
      purchase_date: formData.purchaseDate,
    };

    try {
      await axiosClient.post("/purchases", purchaseData);

      Swal.fire({
        icon: "success",
        title: "Purchase Confirmed",
        text: `You purchased this car for ${price} MAD on ${formData.purchaseDate}.`,
      });

      generatePDF({ ...formData });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Purchase Failed",
        text: error.response?.data?.message || "An error occurred.",
      });
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <FormGroup className="booking__form d-inline-block me-4 mb-4">
        <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
      </FormGroup>
      <FormGroup className="booking__form d-inline-block ms-1 mb-4">
        <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
      </FormGroup>

      <FormGroup className="booking__form d-inline-block me-4 mb-4">
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
      </FormGroup>
      <FormGroup className="booking__form d-inline-block ms-1 mb-4">
        <input type="number" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
      </FormGroup>

      <FormGroup className="booking__form mb-4">
        <input type="date" name="purchaseDate" value={formData.purchaseDate} onChange={handleChange} required />
      </FormGroup>

      <button type="submit" className="btn btn-success w-100">Confirm Purchase</button>
    </Form>
  );
};

export default BuyingForm;
