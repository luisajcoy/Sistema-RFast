import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import CaptchaComponent from "./CaptchaComponent";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.add("auth-page");
    document.getElementById("root").classList.add("auth-page");
    return () => {
      document.body.classList.remove("auth-page");
      document.getElementById("root").classList.remove("auth-page");
    };
  }, []);
  const [loginData, setLoginData] = useState({
    tipoIdentificacion: "",
    numeroIdentificacion: "",
    fechaNacimiento: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [captchaToken, setCaptchaToken] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleCaptchaChange = (token) => {
    setCaptchaToken(token);
    if (token) {
      setMessage(""); // limpiar errores cuando el captcha es válido
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validaciones
    if (
      !loginData.tipoIdentificacion ||
      !loginData.numeroIdentificacion ||
      !loginData.fechaNacimiento
    ) {
      setMessage("Por favor completa todos los campos");
      return;
    }

    if (!captchaToken) {
      setMessage("Por favor completa la verificación reCAPTCHA");
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      const dataToSend = {
        tipoIdentificacion: loginData.tipoIdentificacion,
        numeroIdentificacion: parseInt(loginData.numeroIdentificacion),
        fechaNacimiento: loginData.fechaNacimiento,
        captchaToken: captchaToken, // 👈 importante: enviar el token como "token"
      };

      console.log("📤 Datos enviados al backend:", dataToSend);

      const response = await fetch("http://localhost:9200/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      console.log("📥 Respuesta del servidor - Status:", response.status);

      if (response.ok) {
        const result = await response.json();
        setMessage("Inicio de sesión exitoso ✅");
        console.log("Login exitoso:", result);

        // Redirigir a las órdenes después del login exitoso
        setTimeout(() => {
          navigate("/ordenes");
        }, 1000); // Esperar 1 segundo para mostrar el mensaje de éxito
      } else {
        try {
          const errorData = await response.json();
          console.log("❌ Error del servidor (JSON):", errorData);
          setMessage(errorData.message || "Error en el inicio de sesión");
        } catch (jsonError) {
          const errorText = await response.text();
          console.log("❌ Error del servidor (Texto):", errorText);
          setMessage(
            errorText || `Error ${response.status}: ${response.statusText}`
          );
        }
      }
    } catch (error) {
      console.error("⚡ Error de conexión:", error);
      setMessage("Error de conexión con el servidor");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card card">
        <div className="card-body">
          <div className="text-center mb-4">
            <h2 className="login-title">Iniciar sesión</h2>
            <p className="login-subtitle">EPS RFAST</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group mb-3">
              <select
                className="form-control login-select"
                name="tipoIdentificacion"
                value={loginData.tipoIdentificacion}
                onChange={handleChange}
              >
                <option value="">Tipo de identificación</option>
                <option value="CEDULA">Cédula</option>
                <option value="TARJETA_DE_IDENTIDAD">
                  Tarjeta de Identidad
                </option>
              </select>
            </div>

            <div className="form-group mb-3">
              <input
                type="text"
                name="numeroIdentificacion"
                placeholder="Número de identificación"
                className="form-control login-input"
                value={loginData.numeroIdentificacion}
                onChange={handleChange}
              />
            </div>

            <div className="form-group date-group mb-4">
              <input
                type="date"
                name="fechaNacimiento"
                className="form-control login-input date-input"
                value={loginData.fechaNacimiento}
                onChange={handleChange}
              />
              <span className="date-placeholder">Fecha Nacimiento</span>
              <i className="date-icon"></i>
            </div>

            {/* reCAPTCHA */}
            <div className="form-group mb-4 text-center">
              <CaptchaComponent onCaptchaChange={handleCaptchaChange} />
            </div>

            {/* Mensajes */}
            {message && (
              <div
                className={`alert ${
                  message.includes("exitoso") ? "alert-success" : "alert-danger"
                } mb-3`}
              >
                {message}
              </div>
            )}

            <div className="login-actions">
              <Link to="/registro" className="create-account-link">
                Crear una cuenta
              </Link>

              <button
                type="submit"
                className="btn login-button"
                disabled={isLoading}
              >
                {isLoading ? "Iniciando..." : "Iniciar sesión"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
