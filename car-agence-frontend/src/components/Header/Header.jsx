import React, { useRef } from 'react';
import { Container, Row, Col } from "reactstrap";
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import '../../styles/header.css';
import { useStateContext } from '../../Contextt/ContexteProvide';
import ProfileDrawer from '../UI/ProfileDrawer';

const navLinksDefault = [
  { path: '/home', display: 'Accueil' },
  { path: '/cars', display: 'Location' },
  { path: '/selling', display: 'Ventes' },
  { path: '/about', display: 'À propos' },
  { path: '/contact', display: 'Contact' },
];

const navLinksProfile = [
  { path: '/profile?tab=locations', display: 'Mes Locations' },
  { path: '/profile?tab=achats', display: 'Mes Achats' },
];

const Header = () => {
  const menuRef = useRef(null);
  const toggleMenu = () => menuRef.current.classList.toggle('menu__active');
  const location = useLocation();
  const navigate = useNavigate();
  const { user, setUser } = useStateContext();

  const isProfilePage = location.pathname === "/profile";

  const navLinks = isProfilePage ? navLinksProfile : navLinksDefault;

  const handleLogout = () => {
    setUser(null);
    sessionStorage.clear();
    navigate("/login");
  };

  // Helper function to check active state including query string for profile tabs
  const isNavLinkActive = (path) => {
    if (!path.includes('?')) {
      // No query in path, normal pathname comparison
      return location.pathname === path;
    }
    // If path includes query string, compare full pathname + search
    return location.pathname + location.search === path;
  };

  return (
    <header className="header">
      {/*========= Header haut =======*/}
      <div className="header__top">
        <Container>
          <Row>
            <Col lg='6' md='6' sm='6'>
              <div className="header__top__left">
                <span>Besoin d'aide ? </span>
                <span className="header__top__help">
                  <Link to="/contact">
                    <i className="ri-phone-fill"></i> +212 6 54 23 12 14
                  </Link>
                </span>
              </div>
            </Col>
            <Col lg='6' md='6' sm='6'>
              {!isProfilePage && (
                <div className="header__top__right d-flex align-items-center justify-content-end gap-3">
                  <Link to="/login" className="d-flex align-items-center gap-1">
                    <i className="ri-login-circle-line"></i> Connexion
                  </Link>

                  <Link to="/profile" className="d-flex align-items-center gap-1">
                    <i className="ri-user-line"></i> Profil
                  </Link>
                </div>
              )}
            </Col>
          </Row>
        </Container>
      </div>

      {/*========= Header milieu ======*/}
      <div className="header__middle">
        <Container>
          <Row>
            <Col lg='4' md='3' sm='4'>
              <div className="logo">
                <h1>
                  <Link to="/home" className="d-flex align-items-center gap-2">
                    <i className="ri-car-line"></i>
                    <span>Agence <br /> Vente et Location <br /> de voitures</span>
                  </Link>
                </h1>
              </div>
            </Col>

            <Col lg='3' md='3' sm='4'>
              <div className="header__location d-flex align-items-center gap-2">
                <span><i className="ri-earth-line"></i></span>
                <div className="header__location-content">
                  <h4>Maroc</h4>
                  <h6>El Jadida, Maroc</h6>
                </div>
              </div>
            </Col>

            <Col lg='3' md='3' sm='4'>
              <div className="header__location d-flex align-items-center gap-2">
                <span><i className="ri-time-line"></i></span>
                <div className="header__location-content">
                  <h4>Lundi au Vendredi</h4>
                  <h6>9h - 17h</h6>
                </div>
              </div>
            </Col>

            <Col lg='2' md='3' sm='0' className="d-flex align-items-center justify-content-end">
              <button className="header__btn btn">
                <Link to="/contact">
                  <i className="ri-phone-line"></i> Demander un appel
                </Link>
              </button>
            </Col>
          </Row>
        </Container>
      </div>

      {/*========= Navigation principale =======*/}
      <div className="main__navbar">
        <Container>
          <div className="navigation__wrapper d-flex align-items-center justify-content-between">
            <span className="mobile__menu">
              <i className="ri-menu-line" onClick={toggleMenu}></i>
            </span>

            <div className="navigation" ref={menuRef} onClick={toggleMenu}>
              <div className="menu">
                {navLinks.map((item, index) => (
                  <NavLink
                    key={index}
                    to={item.path}
                    className={isNavLinkActive(item.path) ? 'nav__active nav__item' : 'nav__item'}
                    end={!item.path.includes('?')} // exact matching only for paths without query
                  >
                    {item.display}
                  </NavLink>
                ))}

              </div>
            </div>
            {isProfilePage && user && (
              <div className="profile-actions" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: '1rem' }}>>
                <div className="profile-button">
                  <ProfileDrawer user={user} />
                </div>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={handleLogout}
                >
                  Se déconnecter
                </button>
              </div>
            )}

            {!isProfilePage && (
              <div className="nav__right">
                <div className="search__box">
                  <input type="text" placeholder="Rechercher" />
                  <span>
                    <i className="ri-search-line"></i>
                  </span>
                </div>
              </div>
            )}
          </div>
        </Container>
      </div>
    </header>
  );
};

export default Header;
