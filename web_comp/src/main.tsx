import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import styles from './App.css?inline'; // Importante: '?inline' carga el CSS como string en Vite

class MiWidgetInterno extends HTMLElement {
  constructor() {
    super();
    // 1. Creamos el Shadow Root (modo 'open' para permitir depuración)
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    // 2. Creamos un contenedor interno para React
    const mountPoint = document.createElement('div');
    mountPoint.id = '★root-interno★';

    // 3. Inyectamos el CSS puro dentro del Shadow DOM
    const styleTag = document.createElement('style');
    styleTag.textContent = styles;

    if (this.shadowRoot) {
      this.shadowRoot.appendChild(styleTag);
      this.shadowRoot.appendChild(mountPoint);
    } else {
      console.error("Error: No se pudo acceder al Shadow Root.");
      throw new Error("No se pudo acceder al Shadow Root.");
    }

    // 4. Renderizamos React
    const root = ReactDOM.createRoot(mountPoint);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  }
}

// 5. Definimos la etiqueta personalizada
if (!customElements.get('mi-widget-interno')) {
  customElements.define('mi-widget-interno', MiWidgetInterno);
}