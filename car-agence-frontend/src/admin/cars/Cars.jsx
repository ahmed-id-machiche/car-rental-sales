import { useState, useEffect } from "react";
import axiosClient from "../../Contextt/axiosClient";
import CarItemAdmin from "./CarItemAdmin";
import AddCar from "./AddCar";
import Swal from "sweetalert2";
import { Container, Row, Col, Button, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all"); // New filter state
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const { data } = await axiosClient.get("http://127.0.0.1:8000/api/cars");
        setCars(data.data);
      } catch (error) {
        console.error("Error fetching cars:", error);
      }
    };

    fetchCars();
  }, []);

  const deleteCar = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to get this car back",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosClient.delete(`http://localhost:8000/api/cars/${id}`);
          setCars(cars.filter((car) => car.id !== id));
          Swal.fire("Deleted!", "", "success");
        } catch (e) {
          console.error(e);
        }
      }
    });
  };

  const filteredCars = cars.filter((car) => {
    const matchesSearch =
      car.brand.toLowerCase().includes(search.toLowerCase()) ||
      car.carName.toLowerCase().includes(search.toLowerCase()) ||
      car.model.toLowerCase().includes(search.toLowerCase());

    const price = parseFloat(car.price);
    const min = minPrice ? parseFloat(minPrice) : 0;
    const max = maxPrice ? parseFloat(maxPrice) : Infinity;
    const matchesPrice = price >= min && price <= max;

    let matchesAvailability = true;
    if (availabilityFilter === "available") matchesAvailability = car.available === 1;
    if (availabilityFilter === "sold") matchesAvailability = car.available === 0;

    let matchesType = true;
    if (typeFilter === "rental") matchesType = car.is_for_rent === 1;
    if (typeFilter === "sell") matchesType = car.is_for_sale === 1;

    return matchesSearch && matchesPrice && matchesAvailability && matchesType;
  });

  return (
    <Container className="my-4">
      <Row className="align-items-center mb-3">
        <Col xs={6} md={2} className="mb-2">
          <Button variant="primary" onClick={() => setIsOpen(true)} block>
            Ajouter Voiture
          </Button>
        </Col>

        <Col xs={6} md={2} className="mb-2">
          <Form.Control
            type="text"
            value={search}
            placeholder="Chercher par Nom, Marque, Modèle"
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>

        <Col xs={6} md={2} className="mb-2">
          <Form.Control
            type="number"
            value={minPrice}
            placeholder="Min Prix"
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </Col>

        <Col xs={6} md={2} className="mb-2">
          <Form.Control
            type="number"
            value={maxPrice}
            placeholder="Max Prix"
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </Col>

        <Col xs={6} md={2} className="mb-2">
          <Form.Select
            value={availabilityFilter}
            onChange={(e) => setAvailabilityFilter(e.target.value)}
          >
            <option value="all">Tous les voitures</option>
            <option value="available">Voitures disponibles</option>
            <option value="sold">Voitures vendues</option>
          </Form.Select>
        </Col>

        <Col xs={6} md={2} className="mb-2">
          <Form.Select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="all">Tous types</option>
            <option value="rental">Locations</option>
            <option value="sell">Ventes</option>
          </Form.Select>
        </Col>
      </Row>

      <AddCar isOpen={isOpen} setIsOpen={setIsOpen} cars={cars} setCars={setCars} />

      <CarItemAdmin cars={filteredCars} deleteCar={deleteCar} setCars={setCars} />
    </Container>
  );
};

export default Cars;
