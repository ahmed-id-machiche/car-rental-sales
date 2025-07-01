import React from 'react';
import { Routes, Route , Navigate} from "react-router-dom";

import Home from '../pages/Home';
import About from '../pages/About';
import Blog from '../pages/Blog';
import BlogDetails from '../pages/BlogDetails';
import CarDetails from '../pages/CarDetails';
import CarListing from '../pages/CarListing';
import NotFound from '../pages/NotFound';
import Contact from "../pages/Contact";
import Login from "../Login-auth/Login";
import Register from "../Login-auth/Register";
import Dashboard from "../Dashboard/Dashboard";
import Users from "../admin/users/Users";
import Cars from "../admin/cars/Cars";
import Rents from "../admin/rents/Rents";
import Sells from "../admin/sells/Sells";
import CarSelling from "../pages/CarSelling";
import Profile from "../pages/Profile";
import Details from "../pages/Details";
import StatisticsPage from "../admin/statistics/StatisticsPage";
import ForgotPassword from "../Login-auth/ForgotPassword";
import AdminRoute from "./AdminRoute";
import PrivateRoutes from "./PrivateRoutes";
import Devis from "../admin/Devis/Devis";




const   Routers = () => {

  return <Routes>
    <Route path="/" element={<Navigate to="/home" />} />
    <Route path="/home" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/cars" element={<CarListing />} />
    <Route path="/selling" element={<CarSelling />} />
    <Route path="/cars/:carName" element={<CarDetails />} />
    <Route path="/cars/:carName/:mode" element={<CarDetails />} />
    <Route path="/blogs" element={<Blog />} />
    <Route path="/blogs/:slug" element={<BlogDetails />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/details/:carName" element={<Details />} />
    <Route path="/profile" element={<Profile />} />
    <Route path="/forgot-password" element={<ForgotPassword />} />
    <Route element={<PrivateRoutes />}>
      <Route path="/profile" element={<Profile />} />
    </Route>
    <Route element={<AdminRoute />}>
      <Route path="/dashboard" element={<Dashboard />}>
        <Route index element={<Users />} />
        <Route path="cars" element={<Cars />} />
        <Route path="rents" element={<Rents />} />
        <Route path="sells" element={<Sells />} />
        <Route path="devis" element={<Devis />} />
        <Route path="statistics" element={<StatisticsPage />} />

      </Route>
    </Route>
    <Route path="*" element={<NotFound/>} />
  </Routes>
};
export default Routers
