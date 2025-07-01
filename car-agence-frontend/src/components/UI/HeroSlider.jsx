import React from 'react';
import {Container } from "reactstrap";
import Slider from "react-slick";
import '../../styles/hero-slider.css'
import {Link} from "react-router-dom";

const HeroSlider = () => {
  const settings = {
    fade: true,
    speed: 2000,
    autoplaySpeed: 3000,
    infinite: true,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: false,
  }
  return <Slider {...settings} className="hero__slider">
    <div className="slider__item slider__item-02 mt-0">
      <Container>
        <div className="slider__content">
          <h4 className="text-light mb-3"> À louer 300DH par jour </h4>
          <h1 className='text-light mb-4'>Réservez maintenant et obtenez 30% de réduction </h1>
          <Link to="/cars" className="btn reserve__btn mt-4">
            Réservez maintenant
          </Link>
        </div>
      </Container>
    </div>

    <div className="slider__item slider__item-03 mt-0">
      <Container>
        <div className="slider__content">
          <h6 className="text-light mb-3"> À louer 300DH par jour </h6>
          <h1 className='text-light mb-4'>Réservez maintenant et obtenez 30% de réduction </h1>
          <Link to="/cars" className="btn reserve__btn mt-4">
            Réservez maintenant
          </Link>
        </div>
      </Container>
    </div>

    <div className="slider__item slider__item-02 mt-0">
      <Container>
        <div className="slider__content">
          <h6 className="text-light mb-3"> À louer 300DH par jour </h6>
          <h1 className='text-light mb-4'>Réservez maintenant et obtenez 30% de réduction </h1>
          <Link to="/cars" className="btn reserve__btn mt-4">
            Réservez maintenant
          </Link>
        </div>
      </Container>
    </div>

  </Slider>
}
export default HeroSlider;
