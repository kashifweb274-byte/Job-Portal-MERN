import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Tailwind ki styling yahan se import ho rahi hai
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);