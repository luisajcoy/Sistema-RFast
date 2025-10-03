package com.codewithmosh.backusuario.Mapper;

import com.codewithmosh.backusuario.Dto.ResultadosDto;
import com.codewithmosh.backusuario.Models.ResultadosOrden;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface ResultadosMapper {
    @Mapping(source = "orden.documento.codigo", target= "codigoOrden")
    @Mapping(source = "orden.numeroOrden", target= "numeroOrden")
    @Mapping(source = "orden.fechaOrden", target= "fechaOrden")

    //procedimiento
    @Mapping(source = "procedimiento.nombre", target= "nombreProcedimiento")

    //prueba
    @Mapping(source = "prueba.nombre", target= "nombrePrueba")
    @Mapping(source = "prueba.unidad", target= "unidadPrueba")

    //opcion de prueba
    @Mapping(source = "opcionPrueba.nombre", target= "nombreOpcionPrueba")
    @Mapping(source = "opcionPrueba.valorRefMinF", target= "valorRefMinF")
    @Mapping(source = "opcionPrueba.valorRefMaxF", target= "valorRefMaxF")
    @Mapping(source = "opcionPrueba.valorRefMinM", target= "valorRefMinM")
    @Mapping(source = "opcionPrueba.valorRefMaxM", target= "valorRefMaxM")

    ResultadosDto toDto(ResultadosOrden resultadosOrden);
    List<ResultadosDto> toDtoList(List<ResultadosOrden> resultadosOrdenes);
}
