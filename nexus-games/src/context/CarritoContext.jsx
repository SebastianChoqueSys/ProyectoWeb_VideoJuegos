import { createContext, useContext, useEffect, useState } from "react";
const Ctx = createContext();
export const useCarrito = () => useContext(Ctx);

export function CarritoProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const g = JSON.parse(localStorage.getItem("nexusCarrito") || "[]");
      return Array.isArray(g) ? g : [];
    } catch { return []; }
  });

  useEffect(() => { localStorage.setItem("nexusCarrito", JSON.stringify(items)); }, [items]);

  const agregar = (juego, precio) =>
    setItems((prev) => {
      const ex = prev.find((i) => i.id === juego.id);
      return ex
        ? prev.map((i) => (i.id === juego.id ? { ...i, cantidad: i.cantidad + 1 } : i))
        : [...prev, { id: juego.id, nombre: juego.nombre, imagen: juego.imagen, precio, cantidad: 1 }];
    });

  const cambiarCantidad = (id, delta) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, cantidad: i.cantidad + delta } : i))
          .filter((i) => i.cantidad > 0));

  const quitar = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  const vaciar = () => setItems([]);

  const totalUnidades = items.reduce((a, i) => a + i.cantidad, 0);
  const total = items.reduce((a, i) => a + i.precio * i.cantidad, 0);

  return (
    <Ctx.Provider value={{ items, agregar, cambiarCantidad, quitar, vaciar, totalUnidades, total }}>
      {children}
    </Ctx.Provider>
  );
}