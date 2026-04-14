import "./styles/styles.css"; //esto es para que la carpeta stylos lleve sus funciones en las demas carpetas

import React from "react"; 
import Navbar from "./components/Navbar"; //importa los componentes que ise
import Main from "./components/Main";
import Section from "./components/Section";
import Aside from "./components/Aside";
import Footer from "./components/Footer";

//componente principal de lo quie estoy creando
function App() {
  return (
    //contenedor principal d ela aplicasion
    <div>
      <Navbar />
      <Main /> {/* Contenido principal */}
      <Section />
      <Aside />  {/* Barra lateral */}
      <Footer />  {/* Pie de página */}
    </div>
  );
}
 
export default App;