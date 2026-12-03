import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const enviar = (e) => {
    e.preventDefault();
    alert("Sesión iniciada");
    navigate("/");
  };

  return (
    <main className="main-content auth-main">
      <section className="auth-card auth-login">
        <aside className="auth-side">
          <h2>Bienvenido de vuelta, gamer</h2>
          <p>Inicia sesión para continuar con tu aventura en Nexus Games.</p>
          <ul className="auth-perks">
            <li><i className="fa-solid fa-fire"></i> Accede a ofertas exclusivas</li>
            <li><i className="fa-solid fa-gamepad"></i> Gestiona tu biblioteca de juegos</li>
            <li><i className="fa-solid fa-bell"></i> Entérate de los próximos lanzamientos</li>
          </ul>
        </aside>

        <div className="auth-form-wrap">
          <h1 className="auth-title">Iniciar Sesión</h1>
          <p className="auth-subtitle">Ingresa tus datos para acceder a tu cuenta.</p>

          <form className="auth-form" onSubmit={enviar}>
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
                <input type="password" id="contrasena" name="contrasena" placeholder="Tu contraseña" autoComplete="current-password" required />
              </div>
            </div>

            <button type="submit" className="btn btn-block">
              <i className="fa-solid fa-right-to-bracket"></i> Iniciar Sesión
            </button>
          </form>

          <p className="auth-switch">¿No tienes cuenta? <Link to="/registrarse">Regístrate</Link></p>
          <Link to="/" className="auth-back"><i className="fa-solid fa-arrow-left"></i> Volver al inicio</Link>
        </div>
      </section>
    </main>
  );
}