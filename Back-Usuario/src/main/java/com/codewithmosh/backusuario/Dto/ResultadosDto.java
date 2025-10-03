package com.codewithmosh.backusuario.Dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ResultadosDto{
    //Datos de la orden
    private String codigoOrden;
    private String numeroOrden;
    private LocalDate fechaOrden;

    //Datos del procecdimiento
    private String nombreProcedimiento;

    //Datos de la prueba
    private String nombrePrueba;
    private String unidadPrueba;

    //Datos de la opcion de prueba
    private String nombreOpcionPrueba;
    private Double valorRefMinF;
    private Double valorRefMaxF;
    private Double valorRefMinM;
    private Double valorRefMaxM;

    //Resultados
    private String resOpcion;
    private Double resNumerico;
    private String resTexto;
}
