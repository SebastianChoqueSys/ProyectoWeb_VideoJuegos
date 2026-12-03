import { Link } from "react-router-dom";
import { useCarrito } from "../context/CarritoContext";
import { useTema } from "../context/TemaContext";
import { img } from "../utils/img";

export default function Header({ onCarrito }) {
  const { totalUnidades } = useCarrito();
  const { tema, alternar } = useTema();

  return (
    <header className="main-header">
      <div className="header-container">
        <Link to="/"><img src={img("logo.svg")} alt="Logo Nexus Games" className="logo" /></Link>

        <nav className="navbar">
          <Link to="/"><i className="fa-solid fa-house"></i> Inicio</Link>

          <div className="dropdown">
            <button className="dropbtn" type="button">
              <i className="fa-solid fa-gamepad"></i> Juegos <i className="fa-solid fa-chevron-down"></i>
            </button>
            <div className="dropdown-content">
              <Link to="/proximamente">Próximamente</Link>
              <Link to="/novedades">Novedades</Link>
              <Link to="/noticias">Noticias</Link>
              <Link to="/todos">Todos lo Videojuegos</Link>
            </div>
          </div>

          <div className="dropdown">
            <button className="dropbtn" type="button">
              <i className="fa-solid fa-layer-group"></i> Categorías <i className="fa-solid fa-chevron-down"></i>
            </button>
            <div className="dropdown-content">
              <Link to="/categoria/shooter">Shooters</Link>
              <Link to="/categoria/aventura">Aventura</Link>
              <Link to="/categoria/deportes">Deportes</Link>
              <Link to="/categoria/rpg">RPG</Link>
              <Link to="/categoria/supervivencia">Supervivencia</Link>
              <Link to="/categoria/moba">Moba</Link>
            </div>
          </div>

          <div className="dropdown">
            <button className="dropbtn" type="button">
              <i className="fa-solid fa-fire"></i> Ofertas <i className="fa-solid fa-chevron-down"></i>
            </button>
            <div className="dropdown-content">
              <Link to="/ofertas/50">50% Descuento</Link>
              <Link to="/ofertas/30">30% Descuento</Link>
              <Link to="/ofertas/20">20% Descuento</Link>
              <Link to="/gratis">Gratis</Link>
            </div>
          </div>

          <Link to="/soporte"><i className="fa-solid fa-headset"></i> Soporte</Link>
          <button className="btn-tema" type="button" aria-label="Cambiar tema" onClick={alternar}>
            {tema === "blanco" ? "🌞" : "🌙"}
          </button>
        </nav>

        <div className="user-actions">
          <Link to="/login" className="btn btn-secondary"><i className="fa-solid fa-right-to-bracket"></i> Iniciar Sesión</Link>
          <Link to="/registrarse" className="btn btn-primary"><i className="fa-solid fa-user-plus"></i> Registrarse</Link>
          <button type="button" className="btn-icon-header btn-carrito-header" aria-label="Carrito" onClick={onCarrito}>
            <i className="fa-solid fa-cart-shopping"></i>
            <span className="badge-carrito">{totalUnidades}</span>
          </button>
        </div>
      </div>
    </header>
  );
}