import React, { Fragment } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import Routes from '../../routers/Routers';

const Layout = () => {
  const location = useLocation();

  // Check if the current path is the dashboard route
  const isDashboardPage = location.pathname.includes('/dashboard');
  const isHomePage = location.pathname === '/home';

  return (
    <Fragment>
      {!isDashboardPage && <Header />}
      <div>
        <Routes />
      </div>
      {isHomePage && <Footer />}
    </Fragment>
  );
};

export default Layout;
