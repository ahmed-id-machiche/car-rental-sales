import { useState, useRef } from "react";
import axiosClient from "../../Contextt/axiosClient";
import '../cars/add-car.css';

function AddCar({ isOpen, setIsOpen, cars, setCars }) {
  const [carData, setCarData] = useState({
    brand: "",
    carName: "",
    model: "",
    fuel_type: "gas",
    price: "",
    available: String(true),
    img: null,
    rating: "",
    speed: "",
    gps: "",
    seatType: "",
    automatic: " automatique",
    description: "",
    is_for_rent: false,
    is_for_sale: false,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleClose = () => {
    setIsOpen(false);
    setImagePreview(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "available") {
      setCarData((prevData) => ({ ...prevData, [name]: value === "true" }));
    } else {
      setCarData((prevData) => ({ ...prevData, [name]: value }));
    }
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setCarData((prevData) => ({ ...prevData, [name]: checked }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCarData((prevData) => ({ ...prevData, img: file }));

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const handleAddCar = async () => {
    if (!carData) {
      console.log('Champs requis manquants');
      return;
    }

    const formData = new FormData();
    formData.append("brand", carData.brand);
    formData.append("carName", carData.carName);
    formData.append("model", carData.model);
    formData.append("fuel_type", carData.fuel_type);
    formData.append("price", parseFloat(carData.price));
    formData.set("available", carData.available ? '1' : '0');
    formData.append("img", carData.img);
    formData.append("rating", carData.rating);
    formData.append("speed", carData.speed);
    formData.append("gps", carData.gps);
    formData.append("seatType", carData.seatType);
    formData.append("automatic", carData.automatic);
    formData.append("description", carData.description);
    formData.append("is_for_rent", carData.is_for_rent ? '1' : '0');
    formData.append("is_for_sale", carData.is_for_sale ? '1' : '0');

    try {
      const { data } = await axiosClient.post(
        "http://127.0.0.1:8000/api/cars",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      setCars([...cars, data]);
    } catch (e) {
      console.error("Erreur de validation :", e.response?.data);
      alert('Une erreur est survenue');
    }

    setIsOpen(false);
    setImagePreview(null);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Ajouter une voiture</h3>
          <button className="close-button" onClick={handleClose}>X</button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label>Marque</label>
            <input type="text" name="brand" value={carData.brand} onChange={handleChange} placeholder="Entrez la marque" />
          </div>

          <div className="form-group">
            <label>Nom de la voiture</label>
            <input type="text" name="carName" value={carData.carName} onChange={handleChange} placeholder="Entrez le nom" />
          </div>

          <div className="form-group">
            <label>Modèle</label>
            <input type="text" name="model" value={carData.model} onChange={handleChange} placeholder="Entrez le modèle" />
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
            <input type="number" name="price" value={carData.price} onChange={handleChange} placeholder="Entrez le prix" />
          </div>

          <div className="form-group">
            <label>Disponibilité</label>
            <select name="available" value={carData.available ? "true" : "false"} onChange={handleChange}>
              <option value="true">Disponible</option>
              <option value="false">Non disponible</option>
            </select>
          </div>

          <div className="form-group">
            <label>Note</label>
            <input type="number" name="rating" value={carData.rating} onChange={handleChange} placeholder="Entrez la note" min="0" max="5" />
          </div>

          <div className="form-group">
            <label>Vitesse</label>
            <input type="text" name="speed" value={carData.speed} onChange={handleChange} placeholder="Entrez la vitesse" />
          </div>

          <div className="form-group">
            <label>GPS</label>
            <input type="text" name="gps" value={carData.gps} onChange={handleChange} placeholder="Entrez les fonctionnalités GPS" />
          </div>

          <div className="form-group">
            <label>Type de siège</label>
            <input type="text" name="seatType" value={carData.seatType} onChange={handleChange} placeholder="Entrez le type de siège" />
          </div>

          <div className="form-group">
            <label>Automatique</label>
            <input type="text" name="automatic" value={carData.automatic} onChange={handleChange} placeholder="Entrez le type de transmission" />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={carData.description} onChange={handleChange} placeholder="Entrez la description" />
          </div>

          <div className="form-group">
            <label>
              <input type="checkbox" name="is_for_rent" checked={carData.is_for_rent} onChange={handleCheckboxChange} />
              À louer
            </label>
          </div>

          <div className="form-group">
            <label>
              <input type="checkbox" name="is_for_sale" checked={carData.is_for_sale} onChange={handleCheckboxChange} />
              À vendre
            </label>
          </div>

          <div className="image-upload-container">
            {imagePreview ? (
              <img src={imagePreview} alt="Aperçu" className="image-preview" />
            ) : (
              <div className="upload-icon"></div>
            )}
            <label className="image-upload-label">
              <input type="file" ref={fileInputRef} className="image-upload-input" accept="image/*" onChange={handleFileChange} />
              <button type="button" onClick={triggerFileInput}>
                {imagePreview ? 'Changer l\'image' : 'Télécharger une image'}
              </button>
              <span>Cliquez pour télécharger une image de voiture</span>
            </label>
          </div>
        </div>

        <div className="modal-footer">
          <button className="cancel-button" onClick={handleClose}>Annuler</button>
          <button className="save-button" onClick={handleAddCar}>Ajouter la voiture</button>
        </div>
      </div>
    </div>
  );
}

export default AddCar;
