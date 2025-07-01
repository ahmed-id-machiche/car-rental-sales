import React from 'react';

import CommonSection from '../components/UI/CommonSection';
import Helmet from '../components/Helmet/Helmet';
import AboutSection from '../components/UI/AboutSection';
import {Container,Row,Col } from "reactstrap";
import driverImg from '../assets/all-images/drive.jpg'

const About = () => {
  return <Helmet title="about">
    <CommonSection title="À propos de nous"/>
    <AboutSection/>
    <section className="about__page-section">
      <Container>
        <Row>
          <Col lg='6'  md='6' sm='12'>
            <div className="about__page-img">
              <img src={driverImg} alt="" className="w-100 rounded-3" />
            </div>
          </Col>
          <Col lg="6" md="6" sm="12">
            <div className="about__page-content">
              <h2 className="section__title">
                Nous nous engageons à fournir des voitures sûres
              </h2>

              <p className="section__description">
                Chez Car Agence, la sécurité est au cœur de tout ce que nous faisons.
                Nous sélectionnons soigneusement des véhicules équipés des dernières technologies de sécurité — des systèmes de freinage avancés et l’assistance au maintien de voie aux airbags et au contrôle de stabilité.
                Notre objectif est de garantir que chaque trajet soit non seulement fluide mais aussi sécurisé pour vous et vos passagers.
              </p>

              <p className="section__description">
                Que vous rouliez en ville ou partiez pour un long trajet,
                nos voitures sont régulièrement inspectées et entretenues pour répondre aux normes de sécurité les plus strictes.
                Avec Car Agence, vous pouvez rouler l’esprit tranquille en sachant que votre bien-être est notre priorité sur la route.
              </p>

              <div className=" d-flex align-items-center gap-3 mt-4">
                  <span className="fs-4">
                    <i className="ri-phone-line"></i>
                  </span>

                <div>
                  <h6 className="section__subtitle">Besoin d’aide ?</h6>
                  <h4>+212 6 54 23 12</h4>
                </div>
              </div>
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  </Helmet>
}
export default About;
