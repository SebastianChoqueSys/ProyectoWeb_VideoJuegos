export default function Footer() {
  return (
    <>
      {    <footer id="contacto" className="main-footer">
        <div className="footer-grid">
            <div className="footer-col">
                <h4>Soporte & Contacto</h4>
                <p><i className="fa-solid fa-phone"></i> +51 987 654 321</p>
                <p><i className="fa-solid fa-envelope"></i> soporte@nexusgames.com</p>
                <p><i className="fa-solid fa-location-dot"></i> Av. Universitaria 1801, Lima</p>
            </div>
            <div className="footer-col">
                <h4>Consolas</h4>
                <p><i className="fa-solid fa-gamepad"></i> PC</p>
                <p><i className="fa-brands fa-playstation"></i> PlayStation</p>
                <p><i className="fa-brands fa-xbox"></i> Xbox</p>
                <p><i className="fa-brands fa-nintendo-switch"></i> Nintendo</p>
                <p><i className="fa-brands fa-apple"></i> Móvil</p>
            </div>
            <div className="footer-col">
                <h4>Redes Sociales</h4>
                <p><i className="fa-brands fa-facebook"></i> <a href="https://facebook.com/nexusgames"
                        target="_blank" rel="noreferrer">Facebook</a></p>
                <p><i className="fa-brands fa-twitter"></i> <a href="https://twitter.com/nexusgames"
                        target="_blank" rel="noreferrer">Twitter</a></p>
                <p><i className="fa-brands fa-instagram"></i> <a href="https://instagram.com/nexusgames"
                        target="_blank" rel="noreferrer">Instagram</a></p>
                <p><i className="fa-brands fa-reddit"></i> <a href="https://reddit.com/r/nexusgames"
                        target="_blank" rel="noreferrer">Reddit</a></p>
            </div>
            <div className="footer-col">
                <h4>Metodos de Pago</h4>
                <p><i className="fa-solid fa-credit-card"></i> Tarjetas de Crédito/Débito</p>
                <p><i className="fa-solid fa-wallet"></i> Efectivo en Sucursales</p>
                <p><i className="fa-solid fa-qrcode"></i> Pagos Móviles</p>
            </div>
        </div>
        <div className="footer-bottom">
            <p>Copyright © 2026 UTP - Todos los derechos reservados</p>
        </div>
    </footer>}
    </>
  );
}