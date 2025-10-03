package com.codewithmosh.backusuario.Models;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@Entity
@Table(name = "orden_resultados")
@NoArgsConstructor
@AllArgsConstructor
public class ResultadosOrden {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(columnDefinition = "DATE")
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate fecha;

    @PrePersist
    public void prePersist() {
        this.fecha = LocalDate.now();
    }

    @ManyToOne
    @JoinColumn(name = "id_orden", nullable = false)
    private Orden orden;

    @ManyToOne
    @JoinColumn(name = "id_procedimiento", nullable = false)
    private Procedimientos procedimiento;

    @ManyToOne
    @JoinColumn(name = "id_prueba", nullable = false)
    private Pruebas prueba;

    @ManyToOne
    @JoinColumn(name = "id_opcion_prueba", nullable = false)
    private OpcionesPruebas opcionPrueba;

    //Valores de resultado
    private String resOpcion;
    private Double resNumerico;
    private String resTexto;

}
