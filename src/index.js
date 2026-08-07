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

/* Recover from stale cached JS/CSS chunks after deploy */
if (typeof window !== 'undefined') {
  const ASSET_RELOAD_KEY = 'lumora_asset_reload';
  window.addEventListener('error', (event) => {
    const msg = String(event.message || '');
    const src = String(event.filename || event.target?.href || '');
    const isAssetFailure =
      msg.includes('Loading chunk') ||
      msg.includes('ChunkLoadError') ||
      src.includes('/static/js/') ||
      src.includes('/static/css/');
    if (!isAssetFailure) return;
    if (sessionStorage.getItem(ASSET_RELOAD_KEY)) return;
    sessionStorage.setItem(ASSET_RELOAD_KEY, '1');
    window.location.reload();
  }, true);
  window.addEventListener('load', () => {
    sessionStorage.removeItem(ASSET_RELOAD_KEY);
    const failedStylesheet = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(
      (link) => link.href && !link.sheet
    );
    if (failedStylesheet && !sessionStorage.getItem('lumora_css_reload')) {
      sessionStorage.setItem('lumora_css_reload', '1');
      window.location.reload();
    } else {
      sessionStorage.removeItem('lumora_css_reload');
    }
  });
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
