import { Link } from "react-router-dom";

export default function navbar() {
  return (
    <nav className="navbar">
      <h2 className="brand">Farmacias App ¡ES UN GUSTO ATENDERLOS!</h2>
      <ul className="nav-links">
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/medicamentos">Medicamentos</Link></li>
        <li><Link to="/contacto">Contacto</Link></li>
      </ul>
    </nav>
  );
}
