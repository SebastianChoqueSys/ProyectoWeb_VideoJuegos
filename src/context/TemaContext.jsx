import { createContext, useContext, useEffect, useState } from "react";
const Ctx = createContext();
export const useTema = () => useContext(Ctx);

export function TemaProvider({ children }) {
  const [tema, setTema] = useState(() => localStorage.getItem("nexusTema") || "oscuro");
  useEffect(() => {
    document.body.classList.toggle("tema-blanco", tema === "blanco");
    localStorage.setItem("nexusTema", tema);
  }, [tema]);
  const alternar = () => setTema((t) => (t === "blanco" ? "oscuro" : "blanco"));
  return <Ctx.Provider value={{ tema, alternar }}>{children}</Ctx.Provider>;
}