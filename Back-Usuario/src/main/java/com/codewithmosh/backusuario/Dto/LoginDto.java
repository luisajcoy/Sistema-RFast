package com.codewithmosh.backusuario.Dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class LoginDto {
    private String tipoIdentificacion;
    private Long numeroIdentificacion;
    private LocalDate fechaNacimiento;
    private String captchaToken;
}
