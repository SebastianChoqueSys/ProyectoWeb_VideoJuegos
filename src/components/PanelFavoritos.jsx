import { Link } from "react-router-dom";
import { juegos, precioFinal } from "../data/juegos";
import { useFavoritos } from "../context/FavoritosContext";
import { img } from "../utils/img";

export default function PanelFavoritos({ abierto, onAbrir, onCerrar }) {
  const { ids, alternar } = useFavoritos();
  const lista = juegos.filter((j) => ids.includes(j.id));

  return (
    <>
      <button className="menu-lateral-favoritos" type="button" onClick={onAbrir}>
        <i className="fa-solid fa-heart"></i>
        <span>Favoritos</span>
        <span className="badge-favoritos">{ids.length}</span>
      </button>

      <div className={`fondo-favoritos ${abierto ? "activo" : ""}`} onClick={onCerrar} />
      <aside className={`panel-favoritos ${abierto ? "activo abierto" : ""}`}>
        <div className="encabezado-favoritos">
          <div><h2>♥ Mis favoritos</h2><p>Tus videojuegos guardados</p></div>
          <button type="button" onClick={onCerrar}>×</button>
        </div>
        <div className="favoritos-grid">
          {lista.length === 0 ? (
            <p className="favoritos-vacio">Todavía no tienes videojuegos favoritos.</p>
          ) : lista.map((j) => (
            <article className="favorito-item" key={j.id}>
              <img src={img(j.imagen)} alt="" />
              <h3>{j.nombre}</h3>
              <p>{j.precio ? `S/ ${precioFinal(j).toFixed(2)}` : ""}</p>
              <div className="favorito-acciones">
                <Link className="enlace-ver-mas" to={`/juego/${j.id}`} onClick={onCerrar}>Ver más</Link>
                <button className="btn-eliminar-favorito" type="button" onClick={() => alternar(j.id)}>Quitar</button>
              </div>
            </article>
          ))}
        </div>
      </aside>
    </>
  );
}