import GameCard from "./GameCard";

export default function Catalogo({ titulo, lista, modo = "tienda" }) {
  return (
    <main className="main-content">
      <section id="juegos" className="section-container">
        {titulo && <h2 className="section-title">{titulo}</h2>}
        <div className="games-grid">
          {lista.map((j) => <GameCard key={j.id} juego={j} modo={modo} />)}
        </div>
      </section>
    </main>
  );
}