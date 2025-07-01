import React from 'react';
import '../../styles/about-section.css'
import { Container , Row,Col } from 'reactstrap';
import aboutImg from '../../assets/all-images/cars-img/bmw-offer.png'
const AboutSection = () => {
  return <section className="about__section">
    <Container>
      <Row>
        <Col lg='6' md="6" >
          <div className="about__section-content">
            <h4 className="section__subtitle">À propos de nous</h4>
            <h2 className="section__title">Bienvenue au service de location de voitures</h2>
            <p className="section__description">
              Chez Car Rent Services, nous rendons facile et pratique la recherche du véhicule parfait pour vos besoins — que vous planifiez une escapade de week-end,
              un voyage d'affaires,
              ou que vous ayez simplement besoin d'un véhicule temporaire.
              Nous proposons une large sélection de voitures bien entretenues à la location et à la vente à des prix compétitifs.
              Notre mission est de fournir un service de qualité supérieure avec une expérience fluide et sans tracas du début à la fin.
              Votre voyage commence ici — bienvenue à bord !
            </p>

            <div className="about__section-item d-flex align-items-center">
              <p className="section__description d-flex align-items-center  gap-2">
                <i className="ri-checkbox-circle-line"></i> Large sélection de voitures
              </p>

              <p className="section__description d-flex align-items-center  gap-2">
                <i className="ri-checkbox-circle-line"></i> Plans de location flexibles
              </p>

            </div>
            <div className="about__section-item d-flex align-items-center">
              <p className="section__description d-flex align-items-center  gap-2">
                <i className="ri-checkbox-circle-line"></i> Tarification abordable
              </p>

              <p className="section__description d-flex align-items-center  gap-2">
                <i className="ri-checkbox-circle-line"></i> Excellent service client
              </p>
            </div>
          </div>
        </Col>

        <Col lg="6" md="6" >
          <div className="about__section-img">
            <img src={aboutImg} alt="" className="w-100"/>
          </div>
        </Col>
      </Row>
    </Container>
  </section>

}
export default AboutSection;
