package com.codewithmosh.backusuario.Mapper;

import com.codewithmosh.backusuario.Dto.PerfilDto;
import com.codewithmosh.backusuario.Models.Usuario;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface PerfilMapper {
    PerfilDto toDto(Usuario usuario);
    Usuario toEntity(PerfilDto perfilDto);
    List<PerfilDto> toDtoList(List<Usuario> PerfilList);
}
