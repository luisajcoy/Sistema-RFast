package com.codewithmosh.backusuario.Models;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Entity
@Table(name = "lab_pruebas")
@NoArgsConstructor
@AllArgsConstructor
public class Pruebas {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "id_procedimiento", nullable = false)
    private Procedimientos procedimiento;

    private String codigo;
    private String nombre;
    private String unidad;
    private Long idTipoResultado;
}
