package com.codewithmosh.backusuario.Dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class OrdenDto {
    private String numeroOrden;
    private LocalDate fechaOrden;
    private String codigoDocumento;
    private String numeroIdentificacionPaciente;
    private String nombrePaciente;

}
