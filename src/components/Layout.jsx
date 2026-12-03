import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import PanelCarrito from "./PanelCarrito";
import PanelFavoritos from "./PanelFavoritos";
import Sidebar from "./Sidebar";
import AuthModal from "./AuthModal";

export default function Layout() {
  const [panel, setPanel] = useState(null);          // null | "carrito" | "favoritos"
  const [sidebar, setSidebar] = useState(false);
  const [auth, setAuth] = useState(false);
  const [verHamburguesa, setVerHamburguesa] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);   // al cambiar de página, vuelve arriba

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setPanel(null);
    const onScroll = () => setVerHamburguesa(window.innerWidth > 768 && window.scrollY > 120);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <Header onCarrito={() => setPanel("carrito")} />
      <Outlet />
      <Footer />

      <PanelCarrito abierto={panel === "carrito"} onAbrir={() => setPanel("carrito")} onCerrar={() => setPanel(null)} />
      <PanelFavoritos abierto={panel === "favoritos"} onAbrir={() => setPanel("favoritos")} onCerrar={() => setPanel(null)} />

      <button type="button" className={`ng-scroll-hamburger ${verHamburguesa ? "visible" : ""}`}
              aria-label="Abrir menú" onClick={() => setSidebar(true)}>☰</button>
      <Sidebar abierto={sidebar} onCerrar={() => setSidebar(false)}
               onAuth={() => { setSidebar(false); setAuth(true); }} />
      <AuthModal abierto={auth} onCerrar={() => setAuth(false)} />
    </>
  );
}