import React, { useState } from "react";
import EditCar from "./EditCar";
import axiosClient from "../../Contextt/axiosClient";
import DataTable from "react-data-table-component";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

import { IMAGE_BASE_URL } from "../../config";

const CarItemAdmin = ({ cars, setCars, deleteCar }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [editingCar, setEditingCar] = useState(null);

  const openEditModal = (car) => {
    setEditingCar(car);
    setIsOpen(true);
  };

  const update = async (updatedData) => {
    try {
      const formData = new FormData();
      formData.append("brand", updatedData.brand);
      formData.append("carName", updatedData.carName);
      formData.append("model", updatedData.model);
      formData.append("fuel_type", updatedData.fuel_type);
      formData.append("price", updatedData.price);
      formData.append("available", updatedData.available);
      formData.append("rating", updatedData.rating);
      formData.append("speed", updatedData.speed);
      formData.append("gps", updatedData.gps);
      formData.append("seatType", updatedData.seatType);
      formData.append("automatic", updatedData.automatic);
      formData.append("description", updatedData.description);
      formData.append("is_for_rent", updatedData.is_for_rent);
      formData.append("is_for_sale", updatedData.is_for_sale);
      if (updatedData.img instanceof File) {
        formData.append("img", updatedData.img);
      }

      const { data } = await axiosClient.post(
        `/cars/${updatedData.id}?_method=PUT`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setCars((prevCars) =>
        prevCars.map((car) => (car.id === updatedData.id ? data : car))
      );
      setIsOpen(false);
    } catch (e) {
      console.error("Erreur de mise à jour :", e.response?.data || e);
    }
  };

  const columns = [
    {
      name: "ID",
      selector: (row) => row.id,
      sortable: true,
      width: "70px",
    },
    {
      name: "Photo",
      cell: (row) => (
        <img
          className="car-photo"
          src={`${IMAGE_BASE_URL}/${row.img}`}
          alt="Voiture"
          width={80}
          height={60}
          style={{ objectFit: "cover", borderRadius: "4px" }}
          loading="lazy"
        />
      ),
      width: "100px",
    },
    // Flattened columns:
    {
      name: "Nom",
      selector: (row) => row.carName,
      sortable: true,
    },
    {
      name: "Marque",
      selector: (row) => row.brand,
      sortable: true,
    },
    {
      name: "Modèle",
      selector: (row) => row.model,
      sortable: true,
    },
    {
      name: "Vitesse",
      selector: (row) => row.speed,
      sortable: true,
    },

    {
      name: "Automatique",
      selector: (row) => (row.automatic ? "Oui" : "Non"),
      sortable: true,
    },
    {
      name: "Prix",
      selector: (row) => `${row.price} MAD`,
      sortable: true,
    },

    {
      name: "Disponible",
      cell: (row) => (
        <span className={Number(row.available) === 1 ? "text-success" : "text-danger"}>
        {Number(row.available) === 1 ? "Oui" : "Non"}
      </span>
      ),
      sortable: true,
    },
    {
      name: "Actions",
      cell: (row) => (
        <div className="d-flex gap-2">
          <Button
            variant="outline-primary"
            size="sm"
            onClick={() => openEditModal(row)}
            title="Modifier"
          >
            <FaEdit />
          </Button>
          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => deleteCar(row.id)}
            title="Supprimer"
          >
            <FaTrash />
          </Button>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      width: "120px",
    },
  ];


  return (
    <div className="car-admin-container">
      <DataTable
        columns={columns}
        data={cars}
        pagination
        highlightOnHover
        pointerOnHover
        className="car-admin-datatable"
      />

      {editingCar && (
        <EditCar
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          car={editingCar}
          update={update}
        />
      )}
    </div>
  );
};

export default CarItemAdmin;
