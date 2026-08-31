import React from 'react';
import { Col } from 'reactstrap';
import {Link, useNavigate, useParams} from 'react-router-dom';
import '../../styles/car-item.css';
import { IMAGE_BASE_URL } from '../../config';

const CarItem = (props) => {
  const {
    id,
    img,
    model,
    carName,
    automatic,
    speed,
    price,
    is_for_rent,
    is_for_sale,
  } = props.item;
  console.log("Updated props.item:", props.item);
  const { mode } = useParams();
  const navigate = useNavigate();

  const handleRentClick = () => {
    navigate('/cars', { state: { mode: 'rent' } });
  };

  const handleSaleClick = () => {
    navigate('/selling', { state: { mode: 'sale' } });
  };

  return (
    <Col lg="4" md="4" sm="6" className="mb-5">
      <div className="car__item" >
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
            {price}.00 DH
            {!!is_for_rent && <span> / Jour</span>}
            {!!is_for_sale && <span>  À Vendre</span>}
          </h6>

          <div className="car__item-info d-flex align-items-center justify-content-between mt-3 mb-4">
            <span className="d-flex align-items-center gap-1">
              <i className="ri-car-line"></i> {model}
            </span>
            <span className="d-flex align-items-center gap-1">
  <i className="ri-settings-2-line"></i>
              {automatic ? "Automatique" : "Manuel"}

          </span>

            <span className="d-flex align-items-center gap-1">
              <i className="ri-timer-flash-line"></i> {speed}
            </span>
          </div>

          <div className="d-flex gap-2 justify-content-between">
            {!!is_for_rent && (
              <>
                <button className="w-50 car__item-btn car__btn-rent" onClick={handleRentClick}>
                  <Link
                    to={`/cars/${encodeURIComponent(carName)}/${encodeURIComponent(mode)}`}
                    className="w-100 text-decoration-none text-white"
                  >
                    Louer maintenant
                  </Link>
                </button>

                <button className="w-50 car__item-btn car__btn-details"  >
                  <Link
                    to={`/cars/${encodeURIComponent(carName)}`}
                    className="w-100 text-decoration-none"
                  >
                    Détails
                  </Link>
                </button>
              </>
            )}

            {!!is_for_sale && (
              <>
                <button className="w-50 car__item-btn car__btn-rent" onClick={handleSaleClick} >
                  <Link
                    to={`/cars/${encodeURIComponent(carName)}/${encodeURIComponent(mode)}`}
                    className="w-100 text-decoration-none text-white"
                  >
                    Acheter maintenant
                  </Link>
                </button>

                <button className="w-50 car__item-btn car__btn-details">
                  <Link
                    to={`/cars/${encodeURIComponent(carName)}`}
                    className="w-100 text-decoration-none"
                  >
                    Détails
                  </Link>
                </button>
              </>
            )}
          </div>

        </div>
      </div>
    </Col>
  );
};

export default CarItem;
