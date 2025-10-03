package com.codewithmosh.backusuario.Dto;

import com.codewithmosh.backusuario.Models.Usuario;
import lombok.Data;

import java.time.LocalDate;

@Data
public class UsuarioDto {
    private String nombre;
    private String tipoIdentificacion;
    private Long numeroIdentificacion;
    private String genero;
    private Long celular;
    private LocalDate fechaNacimiento;
    private String direccion;
    private String correo;
    private boolean terminos;
}
