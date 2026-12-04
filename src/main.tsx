import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthGate } from './components/AuthGate';
import './index.css';
import { PRUEBAS } from './pruebas';

if (PRUEBAS) {
  document.title = '[PRUEBAS] ' + document.title;
  const b = document.createElement('div');
  b.textContent = 'PRUEBAS';
  b.style.cssText = 'position:fixed;left:50%;top:0;transform:translateX(-50%);z-index:9999;background:#dc2626;color:#fff;font:800 10px system-ui;padding:2px 8px;border-radius:0 0 8px 8px;pointer-events:none;opacity:.9';
  document.body.appendChild(b);
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <AuthGate>
      <App />
    </AuthGate>
  </React.StrictMode>
);
