package com.codewithmosh.backusuario.Dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class PerfilDto {
    private String nombre;
    private Long numeroIdentificacion;
    private LocalDate fechaNacimiento;
    private String genero;
    private String correo;
    private String direccion;
    private Long celular;
}
