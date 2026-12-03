import { useCarrito } from "../context/CarritoContext";
import { img } from "../utils/img";

export default function Carrito() {
  const { items, quitar, vaciar, total } = useCarrito();

  const finalizar = () => {
    if (items.length === 0) { alert("Tu carrito está vacío."); return; }
    alert("¡Compra realizada con éxito! Gracias por comprar en Nexus Games.");
    vaciar();
  };

  return (
    <main className="main-content">
      <section className="carrito-contenedor">
        <h2 className="section-title"><i className="fa-solid fa-cart-shopping"></i> Tu Carrito de Compras</h2>

        {items.length === 0 ? (
          <p>Tu carrito está vacío. Ve al catálogo para agregar videojuegos.</p>
        ) : items.map((i) => (
          <div className="carrito-item" key={i.id}>
            <img src={img(i.imagen)} alt={i.nombre} />
            <div className="carrito-info">
              <h4>{i.nombre}</h4>
              <p>S/ {i.precio.toFixed(2)} x {i.cantidad} = <strong>S/ {(i.precio * i.cantidad).toFixed(2)}</strong></p>
            </div>
            <button className="btn-quitar" type="button" onClick={() => quitar(i.id)}>
              <i className="fa-solid fa-trash"></i>
            </button>
          </div>
        ))}

        <div className="carrito-resumen">
          <h3>Total a pagar: <span>S/ {total.toFixed(2)}</span></h3>
          <div>
            <button className="btn btn-secondary" type="button" onClick={vaciar}>Vaciar Carrito</button>
            <button className="btn btn-primary" type="button" onClick={finalizar}>Finalizar Compra</button>
          </div>
        </div>
      </section>
    </main>
  );
}