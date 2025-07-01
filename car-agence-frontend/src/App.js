import React from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import Layout from './components/Layout/Layout';

// Replace with your Stripe public key
const stripePromise = loadStripe('pk_test_YOUR_PUBLIC_KEY');

function App() {
  return (
    <Elements stripe={stripePromise}>
      <Layout />
    </Elements>
  );
}

export default App;
