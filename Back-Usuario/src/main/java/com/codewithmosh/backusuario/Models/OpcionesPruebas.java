package com.codewithmosh.backusuario.Models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Entity
@Table(name = "lab_opciones_pruebas")
@NoArgsConstructor
@AllArgsConstructor
public class OpcionesPruebas {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nombre;

    @ManyToOne
    @JoinColumn(name = "id_prueba", nullable = false)
    private Pruebas prueba;

    private String opcion;

    private Double valorRefMinF;
    private Double valorRefMaxF;
    private Double valorRefMinM;
    private Double valorRefMaxM;
}
