import { Link } from "react-router-dom";
import { useState } from "react";
import { img } from "../utils/img";
import { precioFinal } from "../data/juegos";
import detalles from "../data/detalles.json";
import { useCarrito } from "../context/CarritoContext";
import { useFavoritos } from "../context/FavoritosContext";

const ICONOS = {
  pc: "fa-solid fa-gamepad",
  ps: "fa-brands fa-playstation",
  xbox: "fa-brands fa-xbox",
  switch: "fa-brands fa-nintendo-switch",
};

export default function GameCard({ juego, modo = "tienda" }) {
  const { agregar } = useCarrito();
  const { esFavorito, alternar } = useFavoritos();
  const [agregado, setAgregado] = useState(false);

  const fav = esFavorito(juego.id);
  const final = juego.precio ? precioFinal(juego) : 0;
  const tieneDetalle = Boolean(detalles[juego.id]);
  const esNovedad = juego.estado === "novedad";

  const enlace = (texto, clase) =>
    tieneDetalle && <Link to={`/juego/${juego.id}`} className={clase}>{texto}</Link>;

  const onAgregar = () => {
    agregar(juego, final);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 800);
  };

  return (
    <article className={`game-card ${esNovedad ? "news-card" : ""}`} style={{ position: "relative" }}>
      {modo !== "noticia" && (
        <button
          type="button"
          className={`btn-favorito ${fav ? "activo" : ""}`}
          aria-pressed={fav}
          aria-label={fav ? "Quitar de favoritos" : "Agregar a favoritos"}
          onClick={() => alternar(juego.id)}
        >
          {fav ? "♥" : "♡"}
        </button>
      )}

      {juego.imagen && <img loading="lazy" src={img(juego.imagen)} alt={juego.nombre} className="game-img" />}

      <div className="game-info">
        {modo === "noticia" && juego.etiqueta && <p className="news-category">{juego.etiqueta}</p>}
        <h3>{juego.nombre}</h3>

        {modo === "tienda" && (
          <>
            <p>{juego.breve || juego.resumen}</p>
            <div className="game-footer">
              <span className="game-price">{final === 0 ? "Gratis" : `S/ ${final.toFixed(2)}`}</span>
              <div className="game-buttons">
                {enlace(<>Ver más <i className="fa-solid fa-arrow-right"></i></>, "btn btn-card")}
                {final > 0 && (
                  <button type="button" className="btn btn-agregar-juego" onClick={onAgregar}>
                    {agregado
                      ? <><i className="fa-solid fa-check"></i> Agregado</>
                      : <><i className="fa-solid fa-cart-plus"></i> Agregar</>}
                  </button>
                )}
              </div>
            </div>
          </>
        )}

        {modo === "oferta" && (
          <>
            <p className="price-discount">
              <del>S/ {juego.precio.toFixed(2)}</del> <strong>S/ {final.toFixed(2)}</strong>
            </p>
            <div className="game-footer">{enlace("Ver Oferta", "btn btn-primary")}</div>
          </>
        )}

        {modo === "proximo" && (
          <>
            <p className="release-date">Fecha de Lanzamiento: {juego.lanzamiento}</p>
            <div className="game-footer">{enlace("Más Información", "btn btn-primary")}</div>
          </>
        )}

        {modo === "plataformas" && (
          <>
            <p>{juego.resumen}</p>
            {juego.precios
              ? Object.entries(juego.precios).map(([plat, valor]) => (
                  <p key={plat}>
                    <i className="fa-solid fa-money-check-dollar"></i> <i className={ICONOS[plat]}></i>: {valor.toFixed(2)}
                  </p>
                ))
              : juego.gratis && <p className="game-price">Gratis</p>}
            <div className="game-footer">{enlace("Ver más", "btn btn-primary")}</div>
          </>
        )}

        {modo === "noticia" && (
          <>
            <p className="news-description">{juego.resumen}</p>
            {juego.disponible && <span className="game-price">Disponible Ya</span>}
          </>
        )}
      </div>
    </article>
  );
}
