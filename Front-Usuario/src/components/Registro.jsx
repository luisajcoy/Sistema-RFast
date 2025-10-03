import React, { useState, useEffect } from "react";
import "./Registro.css";

export default function Registro() {
  useEffect(() => {
    document.body.classList.add("auth-page");
    document.getElementById("root").classList.add("auth-page");
    return () => {
      document.body.classList.remove("auth-page");
      document.getElementById("root").classList.remove("auth-page");
    };
  }, []);
  const [formData, setFormData] = useState({
    nombre: "",
    tipoIdentificacion: "",
    numeroIdentificacion: "",
    genero: "",
    celular: "",
    fechaNacimiento: "",
    direccion: "",
    correo: "",
    terminos: false,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validar que todos los campos estén llenos
    if (
      !formData.nombre ||
      !formData.tipoIdentificacion ||
      !formData.numeroIdentificacion ||
      !formData.genero ||
      !formData.celular ||
      !formData.fechaNacimiento ||
      !formData.direccion ||
      !formData.correo ||
      !formData.terminos
    ) {
      setMessage("Por favor, completa todos los campos y acepta los términos.");
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      // Preparar los datos según el formato requerido
      const dataToSend = {
        nombre: formData.nombre,
        tipoIdentificacion: formData.tipoIdentificacion, // Ya viene en formato correcto
        numeroIdentificacion: parseInt(formData.numeroIdentificacion),
        genero: formData.genero, // Ya viene en formato correcto
        celular: parseInt(formData.celular),
        fechaNacimiento: formData.fechaNacimiento,
        direccion: formData.direccion,
        correo: formData.correo,
        terminos: formData.terminos,
      };

      const response = await fetch("http://localhost:9200/api/usuarios", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      if (response.ok) {
        const result = await response.json();
        setMessage("¡Usuario registrado exitosamente!");
        console.log("Usuario creado:", result);

        // Limpiar el formulario después del éxito
        setFormData({
          nombre: "",
          tipoIdentificacion: "",
          numeroIdentificacion: "",
          genero: "",
          celular: "",
          fechaNacimiento: "",
          direccion: "",
          correo: "",
          terminos: false,
        });
      } else {
        const error = await response.text();
        setMessage(`Error: ${error}`);
      }
    } catch (error) {
      setMessage(`Error de conexión: ${error.message}`);
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="registro-container">
      <div className="registro-card card shadow-lg">
        <div className="card-body p-4">
          <h2 className="registro-title card-title mb-4">Crea tu cuenta</h2>

          <form onSubmit={handleSubmit} className="registro-form">
            <div className="form-row row g-3">
              <div className="form-group col-md-6">
                <select
                  name="tipoIdentificacion"
                  value={formData.tipoIdentificacion}
                  onChange={handleChange}
                  className="form-select form-control"
                  required
                >
                  <option value="">Tipo de identificación</option>
                  <option value="CEDULA">Cédula</option>
                  <option value="TARJETA_DE_IDENTIDAD">
                    Tarjeta de Identidad
                  </option>
                </select>
              </div>
              <div className="form-group col-md-6">
                <input
                  type="text"
                  name="numeroIdentificacion"
                  value={formData.numeroIdentificacion}
                  onChange={handleChange}
                  placeholder="Número de identificación"
                  className="form-input form-control"
                  required
                />
              </div>
            </div>

            <div className="form-row row g-3">
              <div className="form-group col-md-6">
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Nombre Completo"
                  className="form-input form-control"
                  required
                />
              </div>
              <div className="form-group date-group col-md-6">
                <input
                  type="date"
                  name="fechaNacimiento"
                  value={formData.fechaNacimiento}
                  onChange={handleChange}
                  className="form-input date-input form-control"
                  required
                />
                {!formData.fechaNacimiento && (
                  <span className="date-placeholder">Fecha Nacimiento</span>
                )}
              </div>
            </div>

            <div className="form-row row g-3">
              <div className="form-group col-md-6">
                <select
                  name="genero"
                  value={formData.genero}
                  onChange={handleChange}
                  className="form-select form-control"
                  required
                >
                  <option value="">Género</option>
                  <option value="FEMENINO">Femenino</option>
                  <option value="MASCULINO">Masculino</option>
                </select>
              </div>
              <div className="form-group col-md-6">
                <input
                  type="text"
                  name="direccion"
                  value={formData.direccion}
                  onChange={handleChange}
                  placeholder="Dirección"
                  className="form-input form-control"
                  required
                />
              </div>
            </div>

            <div className="form-row row g-3">
              <div className="form-group col-md-6">
                <input
                  type="tel"
                  name="celular"
                  value={formData.celular}
                  onChange={handleChange}
                  placeholder="Celular"
                  className="form-input form-control"
                  required
                />
              </div>
              <div className="form-group col-md-6">
                <input
                  type="email"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  placeholder="Correo"
                  className="form-input form-control"
                  required
                />
              </div>
            </div>

            <div className="form-group checkbox-group mb-3">
              <div className="form-check">
                <input
                  type="checkbox"
                  id="terminos"
                  name="terminos"
                  checked={formData.terminos}
                  onChange={handleChange}
                  className="checkbox-input form-check-input"
                  required
                />
                <label
                  className="checkbox-text form-check-label"
                  htmlFor="terminos"
                >
                  Acepto los{" "}
                  <a href="#" className="link">
                    Términos del servicio
                  </a>{" "}
                  y la{" "}
                  <a href="#" className="link">
                    Política de privacidad
                  </a>
                </label>
              </div>
            </div>

            {message && (
              <div
                className={`message alert ${
                  message.includes("Error")
                    ? "alert-danger error"
                    : "alert-success success"
                }`}
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              className="submit-button btn btn-primary w-100"
              disabled={isLoading}
            >
              {isLoading ? "Registrando..." : "Siguiente"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
