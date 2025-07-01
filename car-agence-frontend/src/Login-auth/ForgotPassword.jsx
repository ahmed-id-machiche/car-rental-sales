import React, { useState } from 'react';
import axiosClient from "../Contextt/axiosClient";
import '../styles/login.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      await axiosClient.post('/forgot-password', { email });
      setMessage('Password reset link has been sent to your email.');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong.');
    }
  };


  return (
    <section className="login-section">
      <div className="login-container">
        <h2 className="login-title">Forgot Password</h2>

        {message && <div className="login-success">{message}</div>}
        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            className="login-input"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="login-button">Send Reset Link</button>
        </form>
      </div>
    </section>
  );
};

export default ForgotPassword;
