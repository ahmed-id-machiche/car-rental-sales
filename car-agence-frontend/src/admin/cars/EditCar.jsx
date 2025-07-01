import { useState, useEffect } from "react";

function EditCar({ isOpen, setIsOpen, car, update }) {
  const [carData, setCarData] = useState(null);

  useEffect(() => {
    if (car) {
      setCarData({
        ...car,
        available: (car.available === 1 || car.available === true) ? "true" : "false",
        is_for_rent: (car.is_for_rent === 1 || car.is_for_rent === true),
        is_for_sale: (car.is_for_sale === 1 || car.is_for_sale === true),
        automatic: (car.automatic === 1 || car.automatic === true) ? "Automatique" : "Manuelle",
      });
    }
  }, [car]);

  const handleClose = () => setIsOpen(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;
    setCarData(prev => ({ ...prev, [name]: newValue }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setCarData(prev => ({ ...prev, img: file }));
  };

  const handleEditCar = () => {
    const updatedData = {
      ...carData,
      available: carData.available === "true" ? 1 : 0,
      is_for_rent: carData.is_for_rent ? 1 : 0,
      is_for_sale: carData.is_for_sale ? 1 : 0,
      automatic: carData.automatic === "Automatique" ? 1 : 0,
    };
    update(updatedData);
    setIsOpen(false);
  };

  if (!isOpen || !carData) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Modifier la voiture</h3>
          <button className="close-button" onClick={handleClose}>X</button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label>Marque</label>
            <input name="brand" value={carData.brand} onChange={handleChange} placeholder="Entrer la marque" />
          </div>

          <div className="form-group">
            <label>Nom de la voiture</label>
            <input name="carName" value={carData.carName} onChange={handleChange} placeholder="Entrer le nom de la voiture" />
          </div>

          <div className="form-group">
            <label>Modèle</label>
            <input name="model" value={carData.model} onChange={handleChange} placeholder="Entrer le modèle" />
          </div>

          <div className="form-group">
            <label>Type de carburant</label>
            <select name="fuel_type" value={carData.fuel_type} onChange={handleChange}>
              <option value="gas">Essence</option>
              <option value="diesel">Diesel</option>
              <option value="electric">Électrique</option>
            </select>
          </div>

          <div className="form-group">
            <label>Prix</label>
            <input type="number" name="price" value={carData.price} onChange={handleChange} placeholder="Entrer le prix" />
          </div>

          <div className="form-group">
            <label>Disponibilité</label>
            <select name="available" value={carData.available} onChange={handleChange}>
              <option value="true">Disponible</option>
              <option value="false">Indisponible</option>
            </select>
          </div>

          <div className="form-group">
            <label>Note</label>
            <input type="number" name="rating" value={carData.rating} onChange={handleChange} placeholder="Entrer la note" min="0" max="5" />
          </div>

          <div className="form-group">
            <label>Vitesse</label>
            <input name="speed" value={carData.speed} onChange={handleChange} placeholder="Entrer la vitesse" />
          </div>

          <div className="form-group">
            <label>GPS</label>
            <input name="gps" value={carData.gps} onChange={handleChange} placeholder="Fonctionnalités GPS" />
          </div>

          <div className="form-group">
            <label>Type de siège</label>
            <input name="seatType" value={carData.seatType} onChange={handleChange} placeholder="Entrer le type de siège" />
          </div>

          <div className="form-group">
            <label>Boîte de vitesses</label>
            <select name="automatic" value={carData.automatic} onChange={handleChange}>
              <option value="Automatique">Automatique</option>
              <option value="Manuelle">Manuelle</option>
            </select>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={carData.description} onChange={handleChange} placeholder="Entrer la description" />
          </div>

          <div className="form-group">
            <label>
              <input type="checkbox" name="is_for_rent" checked={carData.is_for_rent} onChange={handleChange} />
              À louer
            </label>
          </div>

          <div className="form-group">
            <label>
              <input type="checkbox" name="is_for_sale" checked={carData.is_for_sale} onChange={handleChange} />
              À vendre
            </label>
          </div>

          <div className="form-group">
            <label>Image de la voiture</label>
            <input type="file" name="img" accept="image/*" onChange={handleFileChange} />
          </div>
        </div>

        <div className="modal-footer">
          <button className="cancel-button" onClick={handleClose}>Annuler</button>
          <button className="save-button" onClick={handleEditCar}>Enregistrer</button>
        </div>
      </div>
    </div>
  );
}

export default EditCar;
