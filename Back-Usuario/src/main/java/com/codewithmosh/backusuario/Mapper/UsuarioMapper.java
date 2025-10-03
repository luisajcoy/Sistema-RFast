package com.codewithmosh.backusuario.Mapper;

import com.codewithmosh.backusuario.Dto.UsuarioDto;
import com.codewithmosh.backusuario.Models.Usuario;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

import java.util.List;

@Mapper(componentModel = "spring")
public interface UsuarioMapper {
    UsuarioDto toDto(Usuario usuario);
    Usuario toEntity(UsuarioDto usuarioDto);
    List<UsuarioDto> toDtoList(List<Usuario> usuariosList);
}
