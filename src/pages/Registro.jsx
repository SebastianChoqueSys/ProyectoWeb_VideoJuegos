import { Link, useNavigate } from "react-router-dom";

export default function Registro() {
  const navigate = useNavigate();

  const enviar = (e) => {
    e.preventDefault();                  // antes era method="post" sin servidor
    alert("Cuenta creada");              // un sitio estático no tiene backend real
    navigate("/login");
  };

  return (
    <main className="main-content auth-main">
      <section className="auth-card auth-card-wide">
        <aside className="auth-side">
          <h2>Únete a Nexus Games</h2>
          <p>Crea tu cuenta y vive las historias más poderosas con los mejores títulos del mercado.</p>
          <ul className="auth-perks">
            <li><i className="fa-solid fa-tags"></i> Descuentos de hasta 50%</li>
            <li><i className="fa-solid fa-gift"></i> Juegos gratis cada semana</li>
            <li><i className="fa-solid fa-bolt"></i> Compra rápida y segura</li>
          </ul>
        </aside>

        <div className="auth-form-wrap">
          <h1 className="auth-title">Registrarse</h1>
          <p className="auth-subtitle">Completa tus datos para crear tu cuenta.</p>

          <form className="auth-form" onSubmit={enviar}>
            <div className="field">
              <label htmlFor="nombre">Nombre</label>
              <div className="input-wrap">
                <i className="fa-solid fa-user"></i>
                <input type="text" id="nombre" name="nombre" placeholder="Nombre" autoComplete="given-name" required />
              </div>
            </div>

            <div className="field half">
              <label htmlFor="apellido_paterno">Apellido Paterno</label>
              <div className="input-wrap">
                <i className="fa-solid fa-id-card"></i>
                <input type="text" id="apellido_paterno" name="apellido_paterno" placeholder="Apellido Paterno" autoComplete="family-name" required />
              </div>
            </div>

            <div className="field half">
              <label htmlFor="apellido_materno">Apellido Materno</label>
              <div className="input-wrap">
                <i className="fa-solid fa-id-card"></i>
                <input type="text" id="apellido_materno" name="apellido_materno" placeholder="Apellido Materno" required />
              </div>
            </div>

            <div className="field">
              <label htmlFor="correo">Correo Electrónico</label>
              <div className="input-wrap">
                <i className="fa-solid fa-envelope"></i>
                <input type="email" id="correo" name="correo" placeholder="tucorreo@ejemplo.com" autoComplete="email" required />
              </div>
            </div>

            <div className="field">
              <label htmlFor="contrasena">Contraseña</label>
              <div className="input-wrap">
                <i className="fa-solid fa-lock"></i>
                <input type="password" id="contrasena" name="contrasena" placeholder="Crea una contraseña" autoComplete="new-password" required />
              </div>
            </div>

            <div className="field half">
              <label htmlFor="telefono">Número Telefónico</label>
              <div className="input-wrap">
                <i className="fa-solid fa-phone"></i>
                <input type="tel" id="telefono" name="telefono" placeholder="987 654 321" autoComplete="tel" required />
              </div>
            </div>

            <div className="field half">
              <label htmlFor="fecha_nacimiento">Fecha de Nacimiento</label>
              <div className="input-wrap">
                <i className="fa-solid fa-cake-candles"></i>
                <input type="date" id="fecha_nacimiento" name="fecha_nacimiento" autoComplete="bday" required />
              </div>
            </div>

            <button type="submit" className="btn btn-block">
              <i className="fa-solid fa-user-plus"></i> Registrarse
            </button>
          </form>

          <p className="auth-switch">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
          <Link to="/" className="auth-back"><i className="fa-solid fa-arrow-left"></i> Volver al inicio</Link>
        </div>
      </section>
    </main>
  );
}