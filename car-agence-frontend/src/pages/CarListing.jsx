
import React, { useEffect, useState } from 'react';
import { Container, Col, Row } from "reactstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Helmet from "../components/Helmet/Helmet";
import CommonSection from "../components/UI/CommonSection";
import axiosClient from "../Contextt/axiosClient";
import { useStateContext } from "../Contextt/ContexteProvide";
import '../styles/car-item.css';
import '../styles/button.css';
import { IMAGE_BASE_URL } from '../config';

const CarListing = () => {
  const navigate = useNavigate();
  const { token } = useStateContext();
  const mode = "rent";
  const location = useLocation();
  const passedFilters = location.state || {};
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters state
  const [sortOption, setSortOption] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState('');

  // Fetch rentable cars
  useEffect(() => {
    const fetchCars = async () => {
      try {
        const { data } = await axiosClient.get('/cars');
        let result = (data.data || []).filter(car => car.is_for_rent);

        // Apply passed filters
        const { name, model, minPrice = 0, maxPrice = Infinity } = passedFilters;

        if (name) {
          result = result.filter(car => car.carName.toLowerCase().includes(name.toLowerCase()));
        }
        if (model) {
          result = result.filter(car => car.model.toLowerCase().includes(model.toLowerCase()));
        }
        result = result.filter(car => car.price >= minPrice && car.price <= maxPrice);

        setCars(result);
        setFilteredCars(result);
      } catch (error) {
        console.error("Erreur lors de la récupération des voitures :", error);
        setCars([]);
        setFilteredCars([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, [passedFilters]);


  // Sorting function
  const sortCars = (option, data = filteredCars) => {
    let sorted = [...data];
    if (option === 'low') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (option === 'high') {
      sorted.sort((a, b) => b.price - a.price);
    }
    setFilteredCars(sorted);
  };

  // Handlers for filters
  const handleSortChange = (e) => {
    const selectedOption = e.target.value;
    setSortOption(selectedOption);
    sortCars(selectedOption);
  };

  const handleSearchChange = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    let filtered = cars;

    if (availabilityFilter === 'available') {
      filtered = filtered.filter(car => car.available);
    }

    if (term) {
      filtered = filtered.filter(car =>
        car.carName.toLowerCase().includes(term) ||
        car.model.toLowerCase().includes(term)
      );
    }

    setFilteredCars(filtered);
    sortCars(sortOption, filtered);
  };

  const handleAvailabilityChange = (e) => {
    const value = e.target.value;
    setAvailabilityFilter(value);

    let filtered = cars;

    if (value === 'available') {
      filtered = filtered.filter(car => car.available);
    }
    if (searchTerm) {
      filtered = filtered.filter(car =>
        car.carName.toLowerCase().includes(searchTerm) ||
        car.model.toLowerCase().includes(searchTerm)
      );
    }

    setFilteredCars(filtered);
    sortCars(sortOption, filtered);
  };

  // Rent button click handler
  const handleRentClick = (carName, isAvailable, e) => {
    e.preventDefault();
    if (!isAvailable) return;

    const carRentUrl = `/cars/${encodeURIComponent(carName)}/${mode}`;

    if (!token) {
      navigate("/login", { state: { from: carRentUrl } });
    } else {
      navigate(carRentUrl);
    }
  };

  return (
    <Helmet title='Voitures à louer'>
      <CommonSection title="Voitures à louer" />
      <section>
        <Container>
          <Row>
            <Col lg='12'>
              <div className="d-flex align-items-center gap-3 mb-5 flex-wrap">
                <input
                  type="text"
                  className="form-control w-100"
                  placeholder="Rechercher par nom ou modèle"
                  value={searchTerm}
                  onChange={handleSearchChange}
                  style={{ maxWidth: '300px' }}
                />
                <select
                  className="form-select w-auto"
                  onChange={handleAvailabilityChange}
                  value={availabilityFilter}
                  style={{ minWidth: '180px' }}
                >
                  <option value="">Toutes</option>
                  <option value="available">Disponibles</option>
                </select>
                <select
                  className="form-select w-auto"
                  onChange={handleSortChange}
                  value={sortOption}
                  style={{ minWidth: '180px' }}
                >
                  <option value="">Sélectionner</option>
                  <option value="low">Prix croissant</option>
                  <option value="high">Prix décroissant</option>
                </select>
              </div>
            </Col>

            {loading ? (
              <p>Chargement...</p>
            ) : filteredCars.length > 0 ? (
              filteredCars.map((item) => {
                const { id, img, model, carName, speed, available, price } = item;
                return (
                  <Col lg='4' md='4' sm='6' className="mb-5" key={id}>
                    <div className="car__item">
                      <div className="car-img">
                        <img
                          src={`${IMAGE_BASE_URL}/${img}`}
                          alt={carName}
                          className="w-100"
                          loading="lazy"
                        />
                      </div>

                      <div className="car__item-content mt-4">
                        <h4 className="section__title text-center">{carName}</h4>
                        <h6 className="rent__price text-center">
                          {price}.00 DH <span>/ Jour</span>
                        </h6>

                        <div className="car__item-info d-flex align-items-center justify-content-between mt-3 mb-4">
                          <span className="d-flex align-items-center gap-1">
                            <i className="ri-car-line"></i> {model}
                          </span>
                          <span className="d-flex align-items-center gap-1">
                            <i className="ri-timer-flash-line"></i> {speed}
                          </span>
                          <span className={`d-flex align-items-center gap-1 ${available ? 'text-success' : 'text-danger'}`}>
                            <i className={available ? "ri-checkbox-circle-line" : "ri-close-circle-line"}></i>
                            {available ? 'Disponible' : 'Indisponible'}
                          </span>
                        </div>

                        <div className="d-flex gap-2 justify-content-between">
                          <button
                            className={`w-50 car__item-btn ${available ? 'car__btn-rent' : 'car__btn-disabled'}`}
                            onClick={(e) => handleRentClick(carName, available, e)}
                            disabled={!available}
                          >
                            {available ? 'Louer' : 'Indisponible'}
                          </button>
                          <button className="w-50 car__item-btn car__btn-details">
                            <Link
                              to={`/cars/${encodeURIComponent(carName)}`}
                              className="w-100 text-decoration-none"
                            >
                              Détails
                            </Link>
                          </button>
                        </div>
                      </div>
                    </div>
                  </Col>
                );
              })
            ) : (
              <p>Aucune voiture disponible à la location.</p>
            )}
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default CarListing;
