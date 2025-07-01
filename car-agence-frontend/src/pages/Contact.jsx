import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import Helmet from "../components/Helmet/Helmet";
import CommonSection from "../components/UI/CommonSection";
import { Container, Row, Col, Form, FormGroup, Input } from "reactstrap";
import { Link } from "react-router-dom";
import '../styles/contact.css';

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    if (!form.current) {
      alert("Formulaire introuvable.");
      return;
    }

    emailjs.sendForm(
      'service_va7wyr3',         // Service ID
      'template_ifnckum',        // Template ID
      form.current,              // Référence au formulaire
      '3YJJa0Gvtmvnak-qk'        // Public Key
    ).then(
      (result) => {
        console.log(result.text);
        alert("Message envoyé avec succès !");
      },
      (error) => {
        console.error("EmailJS Error:", error);
        alert("Une erreur s'est produite. Veuillez réessayer.");
      }
    );
  };

  const socialLinks = [
    { url: "#", icon: "ri-facebook-line" },
    { url: "#", icon: "ri-instagram-line" },
    { url: "#", icon: "ri-linkedin-line" },
    { url: "#", icon: "ri-twitter-line" },
  ];

  return (
    <Helmet title="Contact">
      <CommonSection title="Contact" />
      <section className="py-5">
        <Container>
          <Row>
            <Col lg="7" md="7">
              <h6 className="fw-bold mb-4">Entrer en contact</h6>

              <Form innerRef={form} onSubmit={sendEmail} className="p-4 border rounded bg-light shadow-sm">
                <FormGroup className="mb-3">
                  <label htmlFor="name" className="form-label">Nom</label>
                  <Input name="user_name" id="name" placeholder="Votre nom" type="text" className="form-control" required />
                </FormGroup>

                <FormGroup className="mb-3">
                  <label htmlFor="email" className="form-label">Email</label>
                  <Input name="user_email" id="email" placeholder="Votre email" type="email" className="form-control" required />
                </FormGroup>

                <FormGroup className="mb-3">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea
                    name="message"
                    id="message"
                    rows="5"
                    placeholder="Votre message"
                    className="form-control"
                    required
                  ></textarea>
                </FormGroup>

                <button className="btn btn-primary" type="submit">
                  Envoyer le message
                </button>
              </Form>
            </Col>

            <Col lg="5" md="5">
              <div className="contact__info mt-4 mt-md-0">
                <h6 className="fw-bold mb-3">Informations de contact</h6>
                <p className="section__description mb-2">
                  123 Sidi Moussa, El Jadida, Maroc
                </p>
                <div className="mb-2">
                  <h6 className="fs-6 mb-0">Téléphone :</h6>
                  <p className="section__description mb-0">+2126542312</p>
                </div>

                <div className="mb-3">
                  <h6 className="mb-0 fs-6">Email :</h6>
                  <p className="section__description mb-0">example@gmail.com</p>
                </div>

                <h6 className="fw-bold mt-4">Suivez-nous</h6>
                <div className="d-flex align-items-center gap-4 mt-3">
                  {socialLinks.map((item, index) => (
                    <Link to={item.url} key={index} className="social__link-icon fs-4 text-dark">
                      <i className={item.icon}></i>
                    </Link>
                  ))}
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default Contact;
