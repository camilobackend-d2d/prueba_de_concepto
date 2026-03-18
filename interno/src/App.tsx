import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  const [titleTest, setTitleTest] = useState("Contenido de prueba, valor inicial");

  const fetchWidgetData = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
      
      if (!response.ok) {
        throw new Error('Error al conectar con la API');
      }
      
      const data = await response.json();
      
      setTitleTest(data[0].title); // Actualiza el título con el título del primer artículo
      return data;
    } catch (error) {
      console.error("Error en la carga de datos:", error);
      return [];
    }
  };



  return (
    <>
      <div className="★widget-screen★">
        <div className="★widget-card★">
          <h1 className="★widget-title★">Panel Interno</h1>
          <p className="★widget-description★">
            Este es un componente de prueba para validar la conexión con el backend.
          </p>

          <p>
            El título de prueba es: <b>{titleTest}</b>
          </p>

          <div className="★widget-actions★">
            <button onClick={fetchWidgetData} className="★btn-primary★">Sincronizar Datos</button>
            <button className="★btn-secondary★">Configuración</button>
          </div>

          <div className="★widget-footer★">
            <span>Estado: <b className="★status-on★">Conectado</b></span>
            <span>ID: ★uuid_sesion★</span>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
