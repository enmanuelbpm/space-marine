import React from "react";

function Navbar() {
  return (
    // se tiqueta nav que representa la barra de navegacion
    <nav className="navbar">
      // titulo principal con h1
      <h1>Mi Sitio React</h1>
      <ul>
        <li>Inicio</li>
        <li>Servicios</li>
        <li>Contacto</li>
      </ul>
    </nav>
  );
}
// Exporta el componente para poder usarlo en otros archivos
export default Navbar;