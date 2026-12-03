import { Link } from "react-router-dom";
import { useCarrito } from "../context/CarritoContext";
import { img } from "../utils/img";

export default function PanelCarrito({ abierto, onAbrir, onCerrar }) {
  const { items, cambiarCantidad, quitar, vaciar, totalUnidades, total } = useCarrito();

  return (
    <>
      <button id="abrirCarritoFlotante" className="menu-lateral-favoritos menu-lateral-carrito"
        type="button" aria-label="Abrir carrito" onClick={onAbrir}>
        <i className="fa-solid fa-cart-shopping"></i>
        <span>Carrito</span>
        <span className="badge-favoritos">{totalUnidades}</span>
      </button>
      <div className={`fondo-carrito ${abierto ? "activo" : ""}`} onClick={onCerrar} />
      <aside className={`panel-carrito ${abierto ? "abierto" : ""}`} aria-label="Menú lateral de carrito">
        <div className="encabezado-carrito">
          <div>
            <h2><i className="fa-solid fa-cart-shopping"></i> Mi carrito</h2>
            <p>
              {totalUnidades === 0
                ? "El carrito está vacío"
                : `${totalUnidades} ${totalUnidades === 1 ? "juego listo" : "juegos listos"} para comprar`}
            </p>
          </div>
          <button type="button" onClick={onCerrar} aria-label="Cerrar carrito">×</button>
        </div>

        <div className="carrito-lateral-lista">
          {items.length === 0 ? (
            <p className="carrito-vacio-msg">Todavía no tienes videojuegos en el carrito.</p>
          ) : items.map((i) => (
            <div className="carrito-lateral-item" key={i.id}>
              <img src={img(i.imagen)} alt={i.nombre} />
              <div className="carrito-lateral-info">
                <strong title={i.nombre}>{i.nombre}</strong>
                <span className="carrito-lateral-meta">S/ {i.precio.toFixed(2)} c/u</span>
                <span className="carrito-lateral-subtotal">S/ {(i.precio * i.cantidad).toFixed(2)}</span>
              </div>
              <div className="carrito-lateral-controles">
                <div className="carrito-cant-grupo">
                  <button type="button" className="btn-cant-lateral" onClick={() => cambiarCantidad(i.id, -1)}>−</button>
                  <span>{i.cantidad}</span>
                  <button type="button" className="btn-cant-lateral" onClick={() => cambiarCantidad(i.id, 1)}>+</button>
                </div>
                <button type="button" className="btn btn-secondary btn-quitar-lateral" onClick={() => quitar(i.id)}>×</button>
              </div>
            </div>
          ))}
        </div>

        <div className="carrito-lateral-footer">
          <div className="carrito-lateral-total"><span>Total:</span><strong>S/ {total.toFixed(2)}</strong></div>
          <div className="carrito-lateral-acciones">
            <Link to="/carrito" className="btn btn-primary" onClick={onCerrar}>Ir al carrito</Link>
            <button type="button" className="btn btn-secondary" onClick={vaciar}>Vaciar</button>
          </div>
        </div>
      </aside>
    </>
  );
}