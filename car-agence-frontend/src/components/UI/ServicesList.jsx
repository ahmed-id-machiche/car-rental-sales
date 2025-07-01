import React from 'react';
import{Col} from 'reactstrap';
import '../../styles/services-list.css'
import servicesData from '../../assets/data/serviceData';

const ServicesList = () => {
  return <>
    {servicesData.map((item) => (
    <ServiceItem key={item.id} item={item}/>
    ))}
  </>
}
const ServiceItem = ({item}) => (
  <Col lg='4' md='4' sm='6' className="mb-3">
    <div className="service__item">
      <span className="mb-3">
        <i className={item.icon}></i>
      </span>

      <h6>{item.title}</h6>
      <p className="section__description">{item.desc}</p>
     </div>
  </Col>
)

export default ServicesList;
