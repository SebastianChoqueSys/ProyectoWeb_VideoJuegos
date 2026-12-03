import Catalogo from "../components/Catalogo";
import { juegos } from "../data/juegos";

const MARCAS = ["PLAYSTATION", "XBOX", "STEAM", "NINTENDO", "ACTIVISION", "ROCKSTAR GAMES", "EA SPORTS"];

export default function Home() {
  return (
    <>
      <div className="cinta-marcas">
        <div className="cinta-track">
          {[...MARCAS, ...MARCAS].map((m, i) => <span key={i}>{m}</span>)}
        </div>
      </div>

      <section className="hero">
        <h1 className="hero-title">Nexus Games Store</h1>
        <p className="hero-subtitle">
          Vive las historias más poderosas en primera persona con los mejores títulos del mercado.
        </p>
      </section>

      <Catalogo
        titulo={<><i className="fa-solid fa-star"></i> Juegos del Mes</>}
        lista={juegos.filter((j) => j.destacado)}
      />
    </>
  );
}