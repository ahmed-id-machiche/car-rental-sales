import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormGroup, Form } from 'reactstrap';
import '../../styles/find-car-form.css';

const FindCarForm = () => {
  const [name, setName] = useState('');
  const [model, setModel] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [mode, setMode] = useState('all');

  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    const filters = {
      name,
      model,
      minPrice: parseFloat(minPrice) || 0,
      maxPrice: parseFloat(maxPrice) || Infinity,
    };

    if (mode === 'sale') {
      navigate('/selling', { state: filters });
    } else {
      // mode 'rent' or 'all'
      navigate('/cars', { state: { ...filters, mode } });
    }
  };

  return (
    <Form className="form" onSubmit={handleSearch}>
      <div className="d-flex align-items-center justify-content-between flex-wrap">
        <FormGroup className="form__group">
          <input
            type="text"
            placeholder="Nom de la voiture"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </FormGroup>

        <FormGroup className="form__group">
          <input
            type="text"
            placeholder="Modèle de la voiture"
            value={model}
            onChange={(e) => setModel(e.target.value)}
          />
        </FormGroup>

        <FormGroup className="form__group">
          <input
            type="number"
            placeholder="Prix minimum"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </FormGroup>

        <FormGroup className="form__group">
          <input
            type="number"
            placeholder="Prix maximum"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </FormGroup>

        <FormGroup className="form__group">
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="form-select"
          >
            <option value="rent">Location uniquement</option>
            <option value="sale">Vente uniquement</option>
          </select>
        </FormGroup>

        <FormGroup className="form__group">
          <button type="submit" className="btn find__car-btn">
            Trouver une voiture
          </button>
        </FormGroup>
      </div>
    </Form>
  );
};

export default FindCarForm;
