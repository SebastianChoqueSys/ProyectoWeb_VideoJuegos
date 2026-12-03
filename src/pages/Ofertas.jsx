import { useParams } from "react-router-dom";
import Catalogo from "../components/Catalogo";
import { porDescuento } from "../data/juegos";

export default function Ofertas() {
  const { pct } = useParams();
  return <Catalogo titulo={`${pct}% de descuento`} lista={porDescuento(Number(pct))} modo="oferta" />;
}