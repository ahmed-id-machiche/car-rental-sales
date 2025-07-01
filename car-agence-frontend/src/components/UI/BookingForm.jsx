import React, { useState } from 'react';
import { Form, FormGroup } from 'reactstrap';
import Swal from 'sweetalert2';
import axiosClient from '../../Contextt/axiosClient';
import { useStateContext } from '../../Contextt/ContexteProvide';
import jsPDF from 'jspdf';
import '../../styles/booking-form.css'

const BookingForm = ({ carId, price }) => {
  const { user, token } = useStateContext();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    rentalDate: '',
    returnDate: '',
  });

  const [isCardDetailsVisible, setIsCardDetailsVisible] = useState(false); // To toggle card details

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const generatePDF = (data) => {
    const doc = new jsPDF();
    doc.text("Car Rental Receipt", 20, 20);
    doc.text(`Name: ${data.firstName} ${data.lastName}`, 20, 30);
    doc.text(`Email: ${data.email}`, 20, 40);
    doc.text(`Phone: ${data.phone}`, 20, 50);
    doc.text(`Rental Date: ${data.rentalDate}`, 20, 70);
    doc.text(`Return Date: ${data.returnDate}`, 20, 80);
    doc.text(`Total Price: ${data.totalPrice} MAD`, 20, 90);
    doc.save("rental_receipt.pdf");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { rentalDate, returnDate } = formData;

    if (!token) {
      return Swal.fire({
        icon: "error",
        title: "Unauthorized",
        text: "You must be logged in to book.",
      });
    }

    if (!rentalDate || !returnDate) {
      return Swal.fire({
        icon: "error",
        title: "Missing Dates",
        text: "Please select rental and return dates.",
      });
    }

    const start = new Date(rentalDate);
    const end = new Date(returnDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (start < today) {
      return Swal.fire({
        icon: "error",
        title: "Invalid rental date",
        text: "Rental date cannot be in the past.",
      });
    }

    if (end <= start) {
      return Swal.fire({
        icon: "error",
        title: "Invalid return date",
        text: "Return date must be after rental date.",
      });
    }

    const diffInDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const totalPrice = diffInDays * price;

    const rentData = {
      rental_date: rentalDate,
      return_date: returnDate,
      price: totalPrice,
      user_id: user.id,
      car_id: carId,
    };

    try {
      await axiosClient.post("/rents", rentData);

      Swal.fire({
        icon: "success",
        title: "Booking Confirmed",
        text: `You've booked for ${diffInDays} days. Total: ${totalPrice} MAD.`,
      });

      generatePDF({ ...formData, totalPrice });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Booking Failed",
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

      <FormGroup className="booking__form d-inline-block me-4 mb-4">
        <input type="date" name="rentalDate" value={formData.rentalDate} onChange={handleChange} required />
      </FormGroup>

      <FormGroup className="booking__form d-inline-block me-4 mb-4">
        <input type="date" name="returnDate" value={formData.returnDate} onChange={handleChange} required />
      </FormGroup>

      <button type="submit" className="btn btn-primary w-100">Confirm Booking</button>
    </Form>
  );
};

export default BookingForm;
