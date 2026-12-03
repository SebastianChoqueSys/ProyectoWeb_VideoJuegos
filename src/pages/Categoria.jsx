import { useParams } from "react-router-dom";
import Catalogo from "../components/Catalogo";
import { porCategoria } from "../data/juegos";

const NOMBRES = {
  shooter: "Shooters", aventura: "Aventura", deportes: "Deportes",
  rpg: "RPG", supervivencia: "Supervivencia", moba: "MOBA",
};

export default function Categoria() {
  const { cat } = useParams();
  return <Catalogo titulo={NOMBRES[cat] || cat} lista={porCategoria(cat)} modo="plataformas" />;
}