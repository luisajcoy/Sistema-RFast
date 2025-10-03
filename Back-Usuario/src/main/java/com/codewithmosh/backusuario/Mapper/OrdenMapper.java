package com.codewithmosh.backusuario.Mapper;

import com.codewithmosh.backusuario.Dto.OrdenDto;
import com.codewithmosh.backusuario.Models.Orden;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface OrdenMapper {
    @Mapping(source = "documento.codigo", target = "codigoDocumento")
    @Mapping(source = "historiaClinica.usuario.numeroIdentificacion", target= "numeroIdentificacionPaciente")
    @Mapping(source= "historiaClinica.usuario.nombre", target= "nombrePaciente")
    OrdenDto toDto(Orden orden);
    List<OrdenDto> toDtoList(List<Orden> ordenes);

    //Como solo son para metodos GET no se hace un mapper toEntity
}
