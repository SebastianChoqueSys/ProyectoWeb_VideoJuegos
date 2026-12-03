import { HashRouter, Routes, Route } from "react-router-dom";
import { TemaProvider } from "./context/TemaContext";
import { CarritoProvider } from "./context/CarritoContext";
import { FavoritosProvider } from "./context/FavoritosContext";

import Layout from "./components/Layout";
import Catalogo from "./components/Catalogo";
import Home from "./pages/Home";
import Categoria from "./pages/Categoria";
import Ofertas from "./pages/Ofertas";
import TodosLosJuegos from "./pages/TodosLosJuegos";
import Detalle from "./pages/Detalle";
import Carrito from "./pages/Carrito";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Soporte from "./pages/Soporte";

import { gratis, porEstado } from "./data/juegos";
import { noticias } from "./data/noticias";

export default function App() {
  return (
    <HashRouter>
      <TemaProvider>
        <CarritoProvider>
          <FavoritosProvider>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="todos" element={<TodosLosJuegos />} />
                <Route path="categoria/:cat" element={<Categoria />} />
                <Route path="ofertas/:pct" element={<Ofertas />} />
                <Route path="gratis" element={<Catalogo titulo="Juegos Gratis" lista={gratis()} />} />
                <Route path="proximamente" element={<Catalogo titulo="Próximamente" lista={porEstado("proximo")} modo="proximo" />} />
                <Route path="novedades" element={<Catalogo titulo="Novedades" lista={porEstado("novedad")} modo="noticia" />} />
                <Route path="noticias" element={<Catalogo titulo="Noticias" lista={noticias} modo="noticia" />} />
                <Route path="soporte" element={<Soporte />} />
                <Route path="juego/:id" element={<Detalle />} />
                <Route path="carrito" element={<Carrito />} />
                <Route path="login" element={<Login />} />
                <Route path="registrarse" element={<Registro />} />
                <Route path="*" element={<main className="main-content"><p>Página no encontrada</p></main>} />
              </Route>
            </Routes>
          </FavoritosProvider>
        </CarritoProvider>
      </TemaProvider>
    </HashRouter>
  );
}