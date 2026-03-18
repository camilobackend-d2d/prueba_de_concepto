import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const articulosDePrueba = [
  { id: 1, titulo: 'Nuestra Misión', contenido: 'Proporcionar soluciones tecnológicas innovadoras que impulsen el crecimiento de nuestros clientes de manera sostenible.' },
  { id: 2, titulo: 'Servicios Globales', contenido: 'Ofrecemos consultoría estratégica, desarrollo a medida e integración de sistemas en más de 20 países.' },
  { id: 3, titulo: 'Últimas Noticias', contenido: 'Hemos sido reconocidos como líderes en el cuadrante de innovación del sector este trimestre.' },
];

  return (
    <>
      <div className="client-site-wrapper">
      
      {/* Cabecera del Cliente */}
      <header className="client-header">
        <div className="client-logo">CorpSolutions</div>
        <nav>
          <ul className="client-nav-links">
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#servicios">Servicios</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </nav>
      </header>

      {/* Contenido Principal */}
      <main className="client-main-content">
        
        {/* Sección de Bienvenida */}
        <section className="client-welcome-section">
          <h1>Bienvenido a su Panel Corporativo</h1>
          <p>
            Esta es la vista principal de nuestra plataforma. Desde aquí puede gestionar sus servicios y consultar las últimas actualizaciones de la empresa.
          </p>
        </section>

        {/* Bloques de Contenido de Prueba */}
        <section className="client-content-grid">
          {articulosDePrueba.map(articulo => (
            <div key={articulo.id} className="client-article-card">
              <h3>{articulo.titulo}</h3>
              <p>{articulo.contenido}</p>
            </div>
          ))}
        </section>

        <hr />
        {/* ============================================================ */}
        {/* PUNTO DE INTEGRACIÓN: Aquí se cargará tu Widget de React      */}
        {/* ============================================================ */}
        <h4>Opcion 1: Iframe</h4>
        <section 
          id="★contenedor-widget-externo★" 
          className="★contenedor-widget-externo★"
          aria-label="Contenedor de componente externo"
        >
          <iframe
            src="http://localhost:5001"
            width="100%"
            height="500px"
          ></iframe>
        </section>
        <h4>Opcion 2: web-component</h4>
        <section 
          id="★contenedor-widget-externo★" 
          className="★contenedor-widget-externo★"
          aria-label="Contenedor de componente externo"
        >
          {/* Ignorar el error, no se arregló el warning porque es solo una prueba de concepto */}
          {/* esto no es un componente de react, es un web component, que simplificando funciona como una etiqueta HTML normal */}
          <mi-widget-interno></mi-widget-interno>
        </section>

        {/* Más contenido debajo del widget para probar el flujo */}
        <section className="client-article-card" style={{marginTop: '40px'}}>
          <h3>Resumen de Actividad Reciente</h3>
          <p>
            No hay actividad reciente significativa que mostrar en este momento. Vuelva a consultar más tarde.
          </p>
        </section>

      </main>

      {/* Footer del Cliente */}
      <footer className="client-footer">
        <p>&copy; 2026 CorpSolutions Inc. Todos los derechos reservados.</p>
        <p style={{fontSize: '0.75rem', marginTop: '5px'}}>Política de Privacidad | Términos de Servicio</p>
      </footer>

    </div>
    </>
  )
}

export default App
