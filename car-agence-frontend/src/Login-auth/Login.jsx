import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axiosClient from "../Contextt/axiosClient";
import { useStateContext } from "../Contextt/ContexteProvide";
import '../styles/login.css';

const Login = () => {
  const { setAdminToken, setUser, setToken } = useStateContext();
  const navigate = useNavigate();
  const location = useLocation();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!identifier || !password) {
      setError('Email/Nom d’utilisateur et mot de passe requis');
      return;
    }

    try {
      const adminRes = await axiosClient.post('/admin/login', {
        username: identifier,
        password,
      });

      setAdminToken(adminRes.data.admin_token);
      navigate('/dashboard');
      return;
    } catch (adminError) {}

    try {
      const userRes = await axiosClient.post('/login', {
        email: identifier,
        password,
      });

      setUser(userRes.data.user);
      setToken(userRes.data.token);

      const from = location.state?.from || '/home';
      navigate(from, { replace: true });

    } catch (userError) {
      setError(userError.response?.data?.message || 'Échec de la connexion.');
    }
  };

  return (
    <section className="login-section">
      <div className="login-container">
        <h2 className="login-title">Connectez-vous à votre compte</h2>

        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleLogin}>
          <input
            type="text"
            className="login-input"
            placeholder="Email ou Nom d'utilisateur"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            required
          />
          <input
            type="password"
            className="login-input"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="login-button">Se connecter</button>
        </form>

        <a href="/forgot-password" className="login-link">Mot de passe oublié ?</a>
        <p>
          Vous n'avez pas de compte ?
          <a href="/register" className="login-signup-link"> Créer un compte</a>
        </p>
      </div>
    </section>
  );
};

export default Login;
