import React from 'react';
import ReactDOM from 'react-dom/client';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import './index.css';
import App from './App';
import { registerGsap } from './animations/registerGsap';

registerGsap();
gsap.registerPlugin(useGSAP);

if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
