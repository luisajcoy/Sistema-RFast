package com.codewithmosh.backusuario.Repository;

import com.codewithmosh.backusuario.Models.Orden;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface RegistroOrden extends JpaRepository<Orden,Long> {
    List<Orden> findByHistoriaClinica_Usuario_NumeroIdentificacion(Long numeroIdentificacion);
    List<Orden> findByNumeroOrdenAndHistoriaClinica_Usuario_NumeroIdentificacion(String numeroOrden, Long numeroIdentificacion);

    //Filtrar por rango de fecha
    List<Orden> findByHistoriaClinica_Usuario_NumeroIdentificacionAndFechaOrdenBetween(
            Long numeroIdentificacion, LocalDate fechaInicio, LocalDate fechaFin);

    //ordenamiento por fecha descendente y ascendente
    List<Orden> findByHistoriaClinica_Usuario_NumeroIdentificacion(Long numeroidentificacion, Sort sort);
    Optional<Orden> findByNumeroOrden(String numeroOrden);
}
