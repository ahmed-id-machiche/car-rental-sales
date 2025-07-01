
import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useStateContext } from '../Contextt/ContexteProvide';

const PrivateRoutes = () => {
  const { user, token } = useStateContext();
  const location = useLocation();

  if (!user || !token) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <Outlet />;
};

export default PrivateRoutes;
