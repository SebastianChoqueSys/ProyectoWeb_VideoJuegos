import { Link } from "react-router-dom";

export default function Sidebar({ abierto, onCerrar, onAuth }) {
  return (
    <>
      <div className={`ng-sidebar-overlay ${abierto ? "active" : ""}`} onClick={onCerrar} />
      <aside className={`ng-sidebar ${abierto ? "active" : ""}`}>
        <div className="ng-sidebar-header">
          <span>NEXUS GAMES</span>
          <button type="button" className="ng-sidebar-close" onClick={onCerrar}>&times;</button>
        </div>
        <ul className="ng-sidebar-list" onClick={(e) => e.target.closest("a") && onCerrar()}>
          <li><Link to="/">Inicio</Link></li>
          <li>
            <details>
              <summary>Juegos</summary>
              <ul>
                <li><Link to="/proximamente">Próximamente</Link></li>
                <li><Link to="/novedades">Novedades</Link></li>
                <li><Link to="/noticias">Noticias</Link></li>
                <li><Link to="/todos">Todos los juegos</Link></li>
              </ul>
            </details>
          </li>
          <li>
            <details>
              <summary>Categorías</summary>
              <ul>
                <li><Link to="/categoria/shooter">Shooters</Link></li>
                <li><Link to="/categoria/aventura">Aventura</Link></li>
                <li><Link to="/categoria/deportes">Deportes</Link></li>
                <li><Link to="/categoria/rpg">RPG</Link></li>
                <li><Link to="/categoria/supervivencia">Supervivencia</Link></li>
                <li><Link to="/categoria/moba">MOBA</Link></li>
              </ul>
            </details>
          </li>
          <li>
            <details>
              <summary>Ofertas</summary>
              <ul>
                <li><Link to="/ofertas/50">50% Descuento</Link></li>
                <li><Link to="/ofertas/30">30% Descuento</Link></li>
                <li><Link to="/ofertas/20">20% Descuento</Link></li>
                <li><Link to="/gratis">Gratis</Link></li>
              </ul>
            </details>
          </li>
          <li><Link to="/carrito">Carrito</Link></li>
          <li><a href="#" onClick={(e) => { e.preventDefault(); onAuth(); }}>Iniciar Sesión / Registrarse</a></li>
        </ul>
      </aside>
    </>
  );
}