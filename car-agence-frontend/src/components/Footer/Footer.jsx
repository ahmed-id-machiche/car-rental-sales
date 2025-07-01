import React from 'react';
import { Container, Row, Col , ListGroup , ListGroupItem } from "reactstrap";
import { Link } from "react-router-dom";
import '../../styles/footer.css'

const quickLinks = [
  {
    path: '/home',
    display: 'Accueil'
  },
  {
    path: '/about',
    display: 'À propos'
  },
  {
    path: '/selling',
    display: 'Ventes'
  },
  {
    path: '/cars',
    display: 'Location'
  },
  {
    path: '/contact',
    display: 'Contact'
  },
]

const Footer = () => {
  const date = new Date()
  const year = date.getFullYear()
  return <footer className="footer">
    <Container>
      <Row>
        <Col lg='4' md='4' sm='12'>
          <div className="logo footer__logo">
            <h1>
              <Link to="/home" className="d-flex align-items-center gap-3">
                <i className="ri-car-line"></i>
                <span> Location et Vente de voitures <br /> Service </span>
              </Link>
            </h1>
          </div>
          <p className="footer__logo-content">
            Chez Agence Vente et Location de voitures, nous nous engageons à offrir des services de location et de vente de voitures de haute qualité adaptés à vos besoins. Que vous cherchiez à louer une voiture pour un court voyage ou à acheter votre prochain véhicule, notre large sélection et notre équipe de support dédiée sont là pour vous accompagner. Faites l'expérience de la commodité, de la fiabilité et d'un service client exceptionnel avec CarAgence — votre partenaire de confiance sur la route.
          </p>
        </Col>

        <Col lg='2' md='4' sm='6'>
          <div className="mb-4">
            <h5 className="footer__link-title mb-4">Liens rapides</h5>
            <ListGroup>
              {
                quickLinks.map((item, index) => (
                  <ListGroupItem key={index} className="p-0 mt-3 quick__link">
                    <Link to={item.path}>{item.display}</Link>
                  </ListGroupItem>
                ))
              }
            </ListGroup>
          </div>
        </Col>

        <Col lg='3' md='4' sm='6'>
          <div className="mb-4">
            <h5 className="footer__link-title">Siège social</h5>
            <p className="office__info">123 Sidi Moussa, El Jadida, Maroc</p>
            <p className="office__info">Téléphone : +212 6 54 23 12 14</p>
            <p className="office__info">Email : idmachicheahmed59@gmail.com</p>
            <p className="office__info">Heures d'ouverture : 9h - 17h</p>
          </div>
        </Col>

        <Col lg='12'>
          <div className="footer__bottom">
            <p className="section__description d-flex align-items-center justify-content-center gap-1 pt-4">
              <i className="ri-copyright-line"></i> Copyright {year},
              Développé par AHMED ID MACHICHE. Tous droits réservés.
            </p>
          </div>
        </Col>
      </Row>
    </Container>
  </footer>
}

export default Footer;
