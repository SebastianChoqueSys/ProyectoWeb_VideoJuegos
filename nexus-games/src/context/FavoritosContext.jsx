import { createContext, useContext, useEffect, useState } from "react";
const Ctx = createContext();
export const useFavoritos = () => useContext(Ctx);

export function FavoritosProvider({ children }) {
  const [ids, setIds] = useState(() => {
    try {
      const g = JSON.parse(localStorage.getItem("nexusFavoritos") || "[]");
      return Array.isArray(g) ? g : [];
    } catch { return []; }
  });
  useEffect(() => { localStorage.setItem("nexusFavoritos", JSON.stringify(ids)); }, [ids]);

  const alternar = (id) => setIds((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const esFavorito = (id) => ids.includes(id);
  return <Ctx.Provider value={{ ids, alternar, esFavorito }}>{children}</Ctx.Provider>;
}