import React from 'react';
import HeroSlider from '../components/UI/HeroSlider';
import Helmet from "../components/Helmet/Helmet";
import { Container , Row, Col } from 'reactstrap';
import FindCarForm from "../components/UI/FindCarForm";
import AboutSection from "../components/UI/AboutSection";
import ServicesList from "../components/UI/ServicesList";
import CarItem from "../components/UI/CarItem";
import  { useEffect, useState } from 'react';
import axiosClient from '../Contextt/axiosClient';

const Home = () => {

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await axiosClient.get('http://127.0.0.1:8000/api/cars');
        console.log("Fetched Cars:", response.data);
        setCars(response.data.data); // <-- use .data if needed
      } catch (err) {
        console.error("Error fetching cars:", err);
        setError("Failed to load cars");
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  return <Helmet title="Home">
    {/*==== hero section=====*/}
    <section className=" p-0 hero__slider-section">
      <HeroSlider/>
      <div className="hero__form">
        <Container>
          <Row className="form__row">
            <Col lg='4'  sm='4'>
              <div className="find__cars-left">
                <h2>Trouvez votre meilleure voiture ici</h2>
              </div>
            </Col>
            <Col lg='8' md='8' sm='8'>
              <FindCarForm/>
            </Col>
          </Row>
        </Container>
      </div>
    </section>

    {/*==== about section=====*/}
    <AboutSection/>

    {/*==== services section=====*/}
    <section>
      <Container>
        <Row>
          <Col lg='12' className="mb-5 text-center">
            <h6 className="section__subtitle">Découvrez nos</h6>
            <h2 className="section__title">Services populaires</h2>
          </Col>
          <ServicesList/>
        </Row>
      </Container>
    </section>

    {/*==== cars   offers section=====*/}
    <section>
      <Container>
        <Row>
          <Col lg='12' className="text-center mb-5">
            <h6 className="section__subtitle">Venez avec nos</h6>
            <h2 className="section__title">Offres spéciales</h2>
          </Col>
          {
            cars.slice(0, 6).map((item) => (
              <CarItem item={item} key={item.id} fromHomePage={true} />
            ))
          }
        </Row>
      </Container>
    </section>



  </Helmet>
}

export default Home;
