import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import "./Ordenes.css";

export default function Ordenes() {
  const navigate = useNavigate();
  const [ordenes, setOrdenes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filtroOrden, setFiltroOrden] = useState("");
  const [filtroFecha, setFiltroFecha] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOrder, setSortOrder] = useState("desc");
  const ordenesPorPagina = 10;

  // Función para consumir el endpoint de todas las órdenes
  const fetchOrdenes = async (numeroIdentificacion) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `http://localhost:9200/api/ordenes/${numeroIdentificacion}`
      );

      if (!response.ok) {
        throw new Error("Error al cargar las órdenes");
      }

      const data = await response.json();
      setOrdenes(data);
    } catch (err) {
      setError(err.message);
      setOrdenes([]);
    } finally {
      setLoading(false);
    }
  };

  // Función para filtrar por número de orden
  const filtrarPorNumeroOrden = async (numeroOrden) => {
    if (!numeroOrden.trim()) {
      // Si no hay filtro, cargar todas las órdenes
      fetchOrdenes("1087988747");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `http://localhost:9200/api/ordenes/filtrar?numeroOrden=${numeroOrden}&numeroIdentificacion=1087988747`
      );

      if (!response.ok) {
        // Si es un 404 o similar, probablemente no existe esa orden
        if (response.status === 404 || response.status === 204) {
          setOrdenes([]);
          setCurrentPage(1);
          return;
        }
        throw new Error("Error al filtrar las órdenes");
      }

      const data = await response.json();
      setOrdenes(data || []);
      setCurrentPage(1); // Resetear a la primera página
    } catch (err) {
      console.error("Error al filtrar por número de orden:", err);
      setError(null); // No mostrar error, simplemente no hay resultados
      setOrdenes([]);
    } finally {
      setLoading(false);
    }
  };

  // Función para filtrar por mes
  const filtrarPorMes = async (mes, anio) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `http://localhost:9200/api/ordenes/filtrarPorMes?numeroIdentificacion=1087988747&mes=${mes}&anio=${anio}`
      );

      if (!response.ok) {
        // Si es un 404 o similar, probablemente no hay órdenes para ese mes
        if (response.status === 404 || response.status === 204) {
          setOrdenes([]);
          setCurrentPage(1);
          return;
        }
        throw new Error("Error al filtrar las órdenes por mes");
      }

      const data = await response.json();
      // Si la respuesta es exitosa pero el array está vacío o es null
      setOrdenes(data || []);
      setCurrentPage(1); // Resetear a la primera página
    } catch (err) {
      // Solo mostrar error si es un error real de conexión o del servidor
      console.error("Error al filtrar por mes:", err);
      setError(null); // No mostrar error, simplemente no hay resultados
      setOrdenes([]);
    } finally {
      setLoading(false);
    }
  };

  // Función para ordenar órdenes a través de la API
  const ordenarOrdenes = async (orden) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `http://localhost:9200/api/ordenes/ordenarAscDesc?numeroIdentificacion=1087988747&orden=${orden}`
      );

      if (!response.ok) {
        throw new Error("Error al ordenar las órdenes");
      }

      const data = await response.json();
      setOrdenes(data || []);
      setSortOrder(orden); // Actualizar el estado del ordenamiento
      setCurrentPage(1); // Resetear a la primera página
    } catch (err) {
      console.error("Error al ordenar:", err);
      setError("Error al ordenar las órdenes");
    } finally {
      setLoading(false);
    }
  };

  // Manejar presionar Enter en el campo de filtro
  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      filtrarPorNumeroOrden(filtroOrden);
    }
  };

  // Manejar cambio en el filtro de fecha
  const handleFechaChange = (value) => {
    setFiltroFecha(value);
    if (value === "") {
      // Si no hay filtro, cargar todas las órdenes
      fetchOrdenes("1087988747");
    } else {
      // Extraer mes y año del valor seleccionado
      const [anio, mes] = value.split("-");
      filtrarPorMes(parseInt(mes), parseInt(anio));
    }
  };

  useEffect(() => {
    // Usando el número de identificación del usuario real
    // Más tarde podrás obtener este valor del contexto del usuario
    fetchOrdenes("1087988747");
  }, []);

  // Paginación (el ordenamiento ahora se hace en el servidor)
  const indexOfLastOrden = currentPage * ordenesPorPagina;
  const indexOfFirstOrden = indexOfLastOrden - ordenesPorPagina;
  const ordenesActuales = ordenes.slice(indexOfFirstOrden, indexOfLastOrden);
  const totalPaginas = Math.ceil(ordenes.length / ordenesPorPagina);

  const cambiarPagina = (numeroPagina) => {
    setCurrentPage(numeroPagina);
  };

  // Función para navegar al detalle de una orden
  const verDetalle = (orden) => {
    // Usando el numeroOrden para navegar al detalle
    const numeroOrden = orden.numeroOrden || orden.id;
    navigate(`/detalle/${numeroOrden}`);
  };

  // Función para obtener el mensaje apropiado cuando no hay resultados
  const getMensajeSinResultados = () => {
    if (filtroOrden.trim()) {
      return `No se encontraron órdenes con el número "${filtroOrden}"`;
    }
    if (filtroFecha) {
      const [anio, mes] = filtroFecha.split("-");
      const nombresMeses = {
        "01": "enero",
        "02": "febrero",
        "03": "marzo",
        "04": "abril",
        "05": "mayo",
        "06": "junio",
        "07": "julio",
        "08": "agosto",
        "09": "septiembre",
        10: "octubre",
        11: "noviembre",
        12: "diciembre",
      };
      return `No hay órdenes en ${nombresMeses[mes]} de ${anio}`;
    }
    return "No se encontraron órdenes";
  };

  return (
    <div>
      <Header />

      <div className="ordenes-wrapper">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="d-flex align-items-center">
                  <h4 className="mb-0">Ordenes de Laboratorio</h4>
                </div>

                {/* Filtros */}
                <div className="d-flex gap-3">
                  <i className="bi bi-funnel text-muted me-2"></i>
                  <div className="form-group">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="No. Orden (Presiona Enter)"
                      value={filtroOrden}
                      onChange={(e) =>
                        setFiltroOrden(e.target.value.toUpperCase())
                      }
                      onKeyPress={handleKeyPress}
                      style={{ width: "180px" }}
                    />
                  </div>

                  <div className="form-group">
                    <select
                      className="form-select"
                      value={filtroFecha}
                      onChange={(e) => handleFechaChange(e.target.value)}
                      style={{ width: "180px" }}
                    >
                      <option value="">Todos los meses</option>
                      <option value="2025-12">Diciembre 2025</option>
                      <option value="2025-11">Noviembre 2025</option>
                      <option value="2025-10">Octubre 2025</option>
                      <option value="2025-09">Septiembre 2025</option>
                      <option value="2025-08">Agosto 2025</option>
                      <option value="2025-07">Julio 2025</option>
                      <option value="2025-06">Junio 2025</option>
                      <option value="2025-05">Mayo 2025</option>
                      <option value="2025-04">Abril 2025</option>
                      <option value="2025-03">Marzo 2025</option>
                      <option value="2025-02">Febrero 2025</option>
                      <option value="2025-01">Enero 2025</option>
                    </select>
                  </div>

                  {/* Botones de ordenamiento */}
                  <div className="d-flex">
                    <button
                      className={`btn ${
                        sortOrder === "asc"
                          ? "btn-primary"
                          : "btn-outline-primary"
                      } me-1`}
                      onClick={() => ordenarOrdenes("asc")}
                      style={{ width: "40px", height: "38px" }}
                    >
                      <i
                        className={`bi bi-sort-up ${
                          sortOrder === "asc" ? "text-white" : "text-primary"
                        }`}
                        style={{ fontSize: "1.3rem" }}
                      ></i>
                    </button>
                    <button
                      className={`btn ${
                        sortOrder === "desc"
                          ? "btn-primary"
                          : "btn-outline-primary"
                      }`}
                      onClick={() => ordenarOrdenes("desc")}
                      style={{ width: "40px", height: "38px" }}
                    >
                      <i
                        className={`bi bi-sort-down ${
                          sortOrder === "desc" ? "text-white" : "text-primary"
                        }`}
                        style={{ fontSize: "1.3rem" }}
                      ></i>
                    </button>
                  </div>
                </div>
              </div>

              {/* Tabla de órdenes */}
              <div className="card">
                <div className="card-body p-0">
                  {loading ? (
                    <div className="text-center p-4">
                      <div
                        className="spinner-border text-primary"
                        role="status"
                      >
                        <span className="visually-hidden">Cargando...</span>
                      </div>
                    </div>
                  ) : error ? (
                    <div className="alert alert-danger m-3" role="alert">
                      {error}
                    </div>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-hover mb-0">
                        <thead style={{ backgroundColor: "#f8f9fa" }}>
                          <tr>
                            <th className="px-4 py-3 text-muted fw-semibold">
                              Código
                            </th>
                            <th className="px-4 py-3 text-muted fw-semibold">
                              No. de orden
                            </th>
                            <th className="px-4 py-3 text-muted fw-semibold">
                              Fecha
                            </th>
                            <th className="px-4 py-3 text-muted fw-semibold">
                              Opción
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {ordenesActuales.length > 0 ? (
                            ordenesActuales.map((orden, index) => (
                              <tr key={index}>
                                <td className="px-4 py-3 text-muted">
                                  {orden.codigoDocumento}
                                </td>
                                <td className="px-4 py-3 text-muted">
                                  {orden.numeroOrden}
                                </td>
                                <td className="px-4 py-3 text-muted">
                                  {orden.fechaOrden}
                                </td>
                                <td className="px-4 py-3">
                                  <button
                                    className="btn btn-primary btn-sm"
                                    onClick={() => verDetalle(orden)}
                                  >
                                    Ver detalle
                                  </button>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td
                                colSpan="4"
                                className="text-center py-4 text-muted"
                              >
                                {getMensajeSinResultados()}
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>

              {/* Paginación */}
              {!loading && !error && (
                <nav className="mt-4" aria-label="Paginación de órdenes">
                  <ul
                    className="pagination justify-content-center"
                    style={{ gap: "8px" }}
                  >
                    <li
                      className={`page-item ${
                        currentPage === 1 ? "disabled" : ""
                      }`}
                    >
                      <button
                        className="page-link"
                        onClick={() => cambiarPagina(currentPage - 1)}
                        disabled={currentPage === 1}
                        style={{
                          backgroundColor: "white",
                          borderColor: "#dee2e6",
                          color: currentPage === 1 ? "#6c757d" : "#6c757d",
                          padding: "0.5rem",
                          fontSize: "1.2rem",
                          border: "1px solid #dee2e6",
                          width: "40px",
                          height: "40px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        ‹
                      </button>
                    </li>

                    {Array.from(
                      { length: Math.min(totalPaginas, 3) },
                      (_, index) => {
                        const pageNumber = index + 1;
                        return (
                          <li key={pageNumber} className="page-item">
                            <button
                              className="page-link"
                              onClick={() => cambiarPagina(pageNumber)}
                              style={{
                                backgroundColor:
                                  currentPage === pageNumber
                                    ? "#007bff"
                                    : "white",
                                borderColor:
                                  currentPage === pageNumber
                                    ? "#007bff"
                                    : "#dee2e6",
                                color:
                                  currentPage === pageNumber
                                    ? "white"
                                    : "#007bff",
                                padding: "0.5rem",
                                fontWeight:
                                  currentPage === pageNumber ? "500" : "normal",
                                border: "1px solid #dee2e6",
                                width: "40px",
                                height: "40px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              {pageNumber}
                            </button>
                          </li>
                        );
                      }
                    )}

                    <li
                      className={`page-item ${
                        currentPage === totalPaginas ? "disabled" : ""
                      }`}
                    >
                      <button
                        className="page-link"
                        onClick={() => cambiarPagina(currentPage + 1)}
                        disabled={currentPage === totalPaginas}
                        style={{
                          backgroundColor: "white",
                          borderColor: "#dee2e6",
                          color:
                            currentPage === totalPaginas
                              ? "#6c757d"
                              : "#6c757d",
                          padding: "0.5rem",
                          fontSize: "1.2rem",
                          border: "1px solid #dee2e6",
                          width: "40px",
                          height: "40px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        ›
                      </button>
                    </li>
                  </ul>
                </nav>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
