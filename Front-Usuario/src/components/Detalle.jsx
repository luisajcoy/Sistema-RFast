import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "./Header";
import "./Detalle.css";

function Detalle() {
  const { numeroOrden } = useParams();
  const navigate = useNavigate();
  const [resultados, setResultados] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchResultados();
  }, [numeroOrden]);

  const fetchResultados = async () => {
    try {
      setLoading(true);
      setError(null);

      const url = `http://localhost:9200/${numeroOrden}/resultados`;

      const response = await fetch(url);

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `Error ${response.status}: No se pudieron obtener los resultados`
        );
      }

      const data = await response.json();

      // Si los datos vienen como array, tomar el primer elemento
      let processedData = data;
      if (Array.isArray(data) && data.length > 0) {
        processedData = data[0];
      }

      setResultados(processedData);
    } catch (err) {
      setError(`Error al obtener los resultados: ${err.message}`);
      setResultados(null);
    } finally {
      setLoading(false);
    }
  };

  const handleVolver = () => {
    navigate("/ordenes");
  };

  // Helper para obtener los datos correctos
  const getDatos = () => {
    if (!resultados) return null;

    // Si es un array, tomar el primer elemento
    if (Array.isArray(resultados)) {
      return resultados.length > 0 ? resultados[0] : null;
    }

    // Si es un objeto, devolverlo tal como está
    return resultados;
  };

  const datos = getDatos();

  if (loading) {
    return (
      <div className="detalle-container">
        <Header />
        <div className="container-fluid mt-4">
          <div
            className="d-flex justify-content-center align-items-center"
            style={{ minHeight: "60vh" }}
          >
            <div className="text-center">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Cargando...</span>
              </div>
              <p className="mt-3 text-muted">Cargando resultados...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="detalle-container">
        <Header />
        <div className="container-fluid mt-4 px-0">
          <div className="ps-3 mb-3">
            <button className="btn detalle-volver-btn" onClick={handleVolver}>
              <i className="bi bi-arrow-left me-2"></i>
              Volver a Órdenes
            </button>
          </div>
          <div className="px-3">
            <div className="alert alert-danger" role="alert">
              <i className="bi bi-exclamation-triangle me-2"></i>
              {error}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="detalle-container">
      <Header />

      <div className="container-fluid mt-4 px-0">
        <div className="row">
          <div className="col-12">
            {/* Botón volver */}
            <div className="mb-3 ps-3">
              <button className="btn detalle-volver-btn" onClick={handleVolver}>
                <i className="bi bi-arrow-left me-2"></i>
                Volver a Órdenes
              </button>
            </div>

            {/* Contenido principal con padding normal */}
            <div className="px-3">
              {/* Título */}
              <div className="d-flex align-items-center mb-4">
                <i
                  className="bi bi-file-earmark-medical text-primary me-2 detalle-icon"
                  style={{ fontSize: "1.5rem" }}
                ></i>
                <h4 className="mb-0 detalle-titulo">Detalle del Resultado</h4>
              </div>

              {datos ? (
                <div className="row">
                  {/* Información Principal de la Orden */}
                  <div className="col-12 mb-4">
                    <div className="card detalle-card">
                      <div className="card-header bg-primary text-white detalle-section-header">
                        <h5 className="mb-0">
                          <i className="bi bi-info-circle me-2 detalle-icon"></i>
                          Información de la Orden
                        </h5>
                      </div>
                      <div className="card-body">
                        <div className="row g-3">
                          <div className="col-md-4">
                            <div className="p-3 detalle-info-box rounded h-100">
                              <small className="text-muted d-block">
                                Código de Orden
                              </small>
                              <div className="fw-bold text-dark">
                                {datos.codigoOrden}
                              </div>
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div className="p-3 detalle-info-box rounded h-100">
                              <small className="text-muted d-block">
                                Número de Orden
                              </small>
                              <div className="fw-bold text-primary">
                                {datos.numeroOrden}
                              </div>
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div className="p-3 detalle-info-box rounded h-100">
                              <small className="text-muted d-block">
                                Fecha de Orden
                              </small>
                              <div className="fw-bold text-dark">
                                {datos.fechaOrden}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Información Completa de la Prueba - Formato Unificado */}
                  <div className="col-12 mb-4">
                    <div className="card detalle-card">
                      <div className="card-header bg-primary text-white detalle-section-header">
                        <h5 className="mb-0">
                          <i className="bi bi-clipboard-data me-2 detalle-icon"></i>
                          Información de la Prueba y Resultados
                        </h5>
                      </div>
                      <div className="card-body">
                        <div className="table-responsive">
                          <table className="table table-hover detalle-table">
                            <tbody>
                              {/* Procedimiento */}
                              {resultados.nombreProcedimiento && (
                                <tr>
                                  <td
                                    className="fw-semibold text-primary"
                                    style={{ width: "30%" }}
                                  >
                                    Procedimiento
                                  </td>
                                  <td className="text-muted">
                                    {resultados.nombreProcedimiento}
                                  </td>
                                </tr>
                              )}

                              {/* Nombre de la Prueba */}
                              {resultados.nombrePrueba && (
                                <tr>
                                  <td className="fw-semibold text-primary">
                                    Nombre de la Prueba
                                  </td>
                                  <td className="text-muted">
                                    {resultados.nombrePrueba}
                                  </td>
                                </tr>
                              )}

                              {/* Unidad de Medida */}
                              {resultados.unidadPrueba && (
                                <tr>
                                  <td className="fw-semibold text-primary">
                                    Unidad de Medida
                                  </td>
                                  <td className="text-muted">
                                    {resultados.unidadPrueba}
                                  </td>
                                </tr>
                              )}

                              {/* Valores de Referencia Femeninos */}
                              {resultados.valorRefMinF !== undefined &&
                                resultados.valorRefMaxF !== undefined && (
                                  <tr>
                                    <td className="fw-semibold text-primary">
                                      Rango Femenino
                                    </td>
                                    <td className="text-muted">
                                      {resultados.valorRefMinF} -{" "}
                                      {resultados.valorRefMaxF}{" "}
                                      {resultados.unidadPrueba}
                                    </td>
                                  </tr>
                                )}

                              {/* Valores de Referencia Masculinos */}
                              {resultados.valorRefMinM !== undefined &&
                                resultados.valorRefMaxM !== undefined && (
                                  <tr>
                                    <td className="fw-semibold text-primary">
                                      Rango Masculino
                                    </td>
                                    <td className="text-muted">
                                      {resultados.valorRefMinM} -{" "}
                                      {resultados.valorRefMaxM}{" "}
                                      {resultados.unidadPrueba}
                                    </td>
                                  </tr>
                                )}

                              {/* Resultado Numérico */}
                              {resultados.resNumerico !== null &&
                                resultados.resNumerico !== undefined && (
                                  <tr>
                                    <td className="fw-semibold text-primary">
                                      Resultado Numérico
                                    </td>
                                    <td className="text-muted">
                                      {resultados.resNumerico}{" "}
                                      {resultados.unidadPrueba}
                                    </td>
                                  </tr>
                                )}

                              {/* Resultado Textual */}
                              {resultados.resTexto && (
                                <tr>
                                  <td className="fw-semibold text-primary">
                                    Resultado Textual
                                  </td>
                                  <td className="text-muted">
                                    {resultados.resTexto}
                                  </td>
                                </tr>
                              )}

                              {/* Condición de la Prueba */}
                              {resultados.resOpcion && (
                                <tr>
                                  <td className="fw-semibold text-primary">
                                    Condición de la Prueba
                                  </td>
                                  <td className="text-muted">
                                    {resultados.resOpcion}
                                  </td>
                                </tr>
                              )}

                              {/* Opción de Prueba Adicional */}
                              {resultados.nombreOpcionPrueba &&
                                resultados.nombreOpcionPrueba !==
                                  resultados.nombrePrueba && (
                                  <tr>
                                    <td className="fw-semibold text-primary">
                                      Opción de Prueba
                                    </td>
                                    <td className="text-muted">
                                      {resultados.nombreOpcionPrueba}
                                    </td>
                                  </tr>
                                )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="detalle-empty-state text-center">
                  <i
                    className="bi bi-exclamation-triangle text-warning"
                    style={{ fontSize: "3rem" }}
                  ></i>
                  <h5 className="mt-3 text-muted">
                    No se encontraron resultados para esta orden
                  </h5>
                  <p className="text-muted">
                    Verifique que el número de orden sea correcto y que existan
                    resultados disponibles.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Detalle;
