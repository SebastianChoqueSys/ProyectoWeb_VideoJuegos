import { useState } from "react";

export default function AuthModal({ abierto, onCerrar }) {
  const [tab, setTab] = useState("login");

  const enviar = (e) => {
    e.preventDefault();
    alert(tab === "login" ? "Sesión iniciada" : "Cuenta creada");
    e.currentTarget.reset();
    onCerrar();
  };

  // Los enlaces href="#" romperían la navegación (usamos HashRouter),
  // por eso cada uno llama a preventDefault().
  const irA = (destino) => (e) => {
    e.preventDefault();
    setTab(destino);
  };

  const cerrar = (e) => {
    e.preventDefault();
    onCerrar();
  };

  return (
    <div
      className={`ng-modal-overlay ${abierto ? "" : "ng-modal-oculto"}`}
      onClick={(e) => e.target === e.currentTarget && onCerrar()}
    >
      <div className="ng-modal-box">
        <span className="ng-modal-close" onClick={onCerrar}>&times;</span>

        {/* Pestañas superiores */}
        <div className="ng-modal-tabs">
          <button type="button" className={tab === "login" ? "active" : ""} onClick={() => setTab("login")}>
            Iniciar Sesión
          </button>
          <button type="button" className={tab === "registro" ? "active" : ""} onClick={() => setTab("registro")}>
            Registrarse
          </button>
        </div>

        {tab === "login" ? (
          /* ================= FORMULARIO INICIAR SESIÓN ================= */
          <form className="ng-modal-form" onSubmit={enviar}>
            <div className="ng-form-header">
              <h2>Iniciar Sesión</h2>
              <p>Ingresa tus datos para acceder a tu cuenta.</p>
            </div>

            <div className="ng-input-group">
              <label htmlFor="ngLoginEmail">Correo Electrónico</label>
              <div className="ng-input-icon-wrap">
                <i className="fa-solid fa-envelope"></i>
                <input type="email" id="ngLoginEmail" placeholder="tucorreo@ejemplo.com" autoComplete="email" required />
              </div>
            </div>

            <div className="ng-input-group">
              <label htmlFor="ngLoginPass">Contraseña</label>
              <div className="ng-input-icon-wrap">
                <i className="fa-solid fa-lock"></i>
                <input type="password" id="ngLoginPass" placeholder="Tu contraseña" autoComplete="current-password" required />
              </div>
            </div>

            <button type="submit" className="ng-submit-btn">
              <i className="fa-solid fa-right-to-bracket"></i> Iniciar Sesión
            </button>

            <div className="ng-modal-links">
              <p>¿No tienes cuenta? <a href="#" onClick={irA("registro")}>Regístrate</a></p>
              <a href="#" className="ng-back-link" onClick={cerrar}>
                <i className="fa-solid fa-arrow-left"></i> Volver al inicio
              </a>
            </div>
          </form>
        ) : (
          /* ================= FORMULARIO REGISTRARSE ================= */
          <form className="ng-modal-form" onSubmit={enviar}>
            <div className="ng-form-header">
              <h2>Registrarse</h2>
              <p>Completa tus datos para crear tu cuenta.</p>
            </div>

            <div className="ng-input-group">
              <label htmlFor="ngRegNombre">Nombre</label>
              <div className="ng-input-icon-wrap">
                <i className="fa-solid fa-user"></i>
                <input type="text" id="ngRegNombre" placeholder="Nombre" autoComplete="given-name" required />
              </div>
            </div>

            {/* Fila de 2 columnas: Apellidos */}
            <div className="ng-form-row">
              <div className="ng-input-group">
                <label htmlFor="ngRegApPat">Apellido Paterno</label>
                <div className="ng-input-icon-wrap">
                  <i className="fa-solid fa-id-card"></i>
                  <input type="text" id="ngRegApPat" placeholder="Apellido Paterno" required />
                </div>
              </div>

              <div className="ng-input-group">
                <label htmlFor="ngRegApMat">Apellido Materno</label>
                <div className="ng-input-icon-wrap">
                  <i className="fa-solid fa-id-card"></i>
                  <input type="text" id="ngRegApMat" placeholder="Apellido Materno" required />
                </div>
              </div>
            </div>

            <div className="ng-input-group">
              <label htmlFor="ngRegEmail">Correo Electrónico</label>
              <div className="ng-input-icon-wrap">
                <i className="fa-solid fa-envelope"></i>
                <input type="email" id="ngRegEmail" placeholder="tucorreo@ejemplo.com" autoComplete="email" required />
              </div>
            </div>

            <div className="ng-input-group">
              <label htmlFor="ngRegPass">Contraseña</label>
              <div className="ng-input-icon-wrap">
                <i className="fa-solid fa-lock"></i>
                <input type="password" id="ngRegPass" placeholder="Crea una contraseña" autoComplete="new-password" required />
              </div>
            </div>

            {/* Fila de 2 columnas: Teléfono y Fecha */}
            <div className="ng-form-row">
              <div className="ng-input-group">
                <label htmlFor="ngRegTel">Número Telefónico</label>
                <div className="ng-input-icon-wrap">
                  <i className="fa-solid fa-phone"></i>
                  <input type="tel" id="ngRegTel" placeholder="987 654 321" autoComplete="tel" required />
                </div>
              </div>

              <div className="ng-input-group">
                <label htmlFor="ngRegFecha">Fecha de Nacimiento</label>
                <div className="ng-input-icon-wrap">
                  <i className="fa-solid fa-cake-candles"></i>
                  <input type="date" id="ngRegFecha" required />
                </div>
              </div>
            </div>

            <button type="submit" className="ng-submit-btn">
              <i className="fa-solid fa-user-plus"></i> Registrarse
            </button>

            <div className="ng-modal-links">
              <p>¿Ya tienes cuenta? <a href="#" onClick={irA("login")}>Inicia sesión</a></p>
              <a href="#" className="ng-back-link" onClick={cerrar}>
                <i className="fa-solid fa-arrow-left"></i> Volver al inicio
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}