import React, { useState, useEffect } from "react";
import Header from "./Header";
import "./Perfil.css";

export default function Perfil() {
  const [perfilData, setPerfilData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Simulando número de identificación - en una app real vendría del contexto/auth
  const numeroIdentificacion = 1087988747;

  useEffect(() => {
    const fetchPerfil = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `http://localhost:9200/api/perfil/${numeroIdentificacion}`
        );

        if (response.ok) {
          const data = await response.json();
          setPerfilData(data);
        } else {
          setError("Error al cargar la información del perfil");
        }
      } catch (error) {
        console.error("Error:", error);
        setError("Error de conexión con el servidor");
      } finally {
        setLoading(false);
      }
    };

    fetchPerfil();
  }, [numeroIdentificacion]);

  if (loading) {
    return (
      <>
        <Header />
        <div className="perfil-container">
          <div className="loading-spinner">
            <div className="spinner-border text-primary" role="status">
              <span className="sr-only">Cargando...</span>
            </div>
            <p>Cargando información personal...</p>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header />
        <div className="perfil-container">
          <div className="error-message">
            <div className="alert alert-danger" role="alert">
              <i className="bi bi-exclamation-triangle"></i>
              {error}
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="perfil-container">
        <div className="perfil-content">
          {/* Título principal */}
          <div className="perfil-header">
            <h1 className="perfil-title">Información Personal</h1>
          </div>

          {/* Tarjeta de información */}
          <div className="perfil-card">
            <div className="perfil-avatar-section">
              <div className="perfil-avatar">
                <i className="bi bi-person-circle"></i>
              </div>
            </div>

            <div className="perfil-info-grid">
              {/* Columna izquierda */}
              <div className="perfil-info-column">
                <div className="info-field">
                  <label className="info-label">Nombre Completo</label>
                  <p className="info-value">
                    {perfilData?.nombreCompleto || "Luisa Fernanda Jimenez Coy"}
                  </p>
                </div>

                <div className="info-field">
                  <label className="info-label">Identificación</label>
                  <p className="info-value">
                    {perfilData?.numeroIdentificacion || "1087988747"}
                  </p>
                </div>

                <div className="info-field">
                  <label className="info-label">Fecha de nacimiento</label>
                  <p className="info-value">
                    {perfilData?.fechaNacimiento || "10/02/2005"}
                  </p>
                </div>

                <div className="info-field">
                  <label className="info-label">Correo</label>
                  <p className="info-value">
                    {perfilData?.correo || "Luisacoy2005@gmail.com"}
                  </p>
                </div>
              </div>

              {/* Columna derecha */}
              <div className="perfil-info-column">
                <div className="info-field">
                  <label className="info-label">Sexo biológico</label>
                  <p className="info-value">
                    {perfilData?.sexoBiologico || "Femenino"}
                  </p>
                </div>

                <div className="info-field">
                  <label className="info-label">Dirección de residencia</label>
                  <p className="info-value">
                    {perfilData?.direccionResidencia ||
                      "Conjunto Aguazul Mz8 Ca5a"}
                  </p>
                </div>

                <div className="info-field">
                  <label className="info-label">Número de celular</label>
                  <p className="info-value">
                    {perfilData?.numeroCelular || "3233835245"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
