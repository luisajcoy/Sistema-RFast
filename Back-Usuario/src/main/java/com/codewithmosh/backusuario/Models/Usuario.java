package com.codewithmosh.backusuario.Models;


import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;

@Table(name = "usuario")
@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
public class Usuario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nombre", nullable = false, length = 100)
    private String nombre;

    @Enumerated(EnumType.STRING)
    @Column(name = "tipo_identificacion", nullable = false)
    private Tipo tipoIdentificacion;

    @Column(nullable = false, length = 100, unique = true)
    private Long numeroIdentificacion;

    @Enumerated(EnumType.STRING)
    @Column(name = "genero", nullable = false)
    private Genero genero;

    @Column (name = "celular", nullable = false, length = 11)
    private Long celular;

    //Updatable -> para que no se pueda modificar ese campo
    @Column(columnDefinition = "DATE", nullable = false, updatable = false)
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate fechaNacimiento;

    @Column(nullable = false,length = 100)
    private String direccion;

    @Column(nullable = false)
    @Email(message = "El correo no es valido")
    private String correo;

    @Column(nullable= false)
    private boolean terminos=false;

    @Column(nullable = false)
    private boolean activo=true;

    @Column(name ="fecha_creacion", nullable = false)
    @CreationTimestamp
    private LocalDate FechaCreacion;

    @UpdateTimestamp
    @Column(name= "fecha_actualizacion")
    private LocalDate FechaActualizacion;

    public enum Tipo{
        CEDULA,
        TARJETA_DE_IDENTIDAD,
    }

    public enum Genero{
        MASCULINO,
        FEMENINO,
    }

}
