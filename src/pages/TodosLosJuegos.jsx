import { useState } from "react";
import Catalogo from "../components/Catalogo";
import { juegos } from "../data/juegos";

export default function TodosLosJuegos() {
  const [texto, setTexto] = useState("");
  const lista = juegos
  .filter((j) => j.todos)
  .filter((j) => j.nombre.toLowerCase().includes(texto.toLowerCase().trim()));

  return (
    <>
      <div className="section-container" style={{ paddingBottom: 0 }}>
        <label htmlFor="buscador">Buscar videojuego:</label>
        <input type="search" id="buscador" placeholder="Escribe el nombre de un juego"
               aria-label="Buscar videojuegos" value={texto} onChange={(e) => setTexto(e.target.value)} />
      </div>
      <Catalogo titulo="Todos los videojuegos" lista={lista} modo="plataformas" />
    </>
  );
}