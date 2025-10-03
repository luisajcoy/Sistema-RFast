package com.codewithmosh.backusuario.Services;

import com.codewithmosh.backusuario.Dto.UsuarioDto;
import com.codewithmosh.backusuario.Mapper.UsuarioMapper;
import com.codewithmosh.backusuario.Models.Usuario;
import com.codewithmosh.backusuario.Repository.RegistroRepo;
import org.springframework.stereotype.Service;

@Service
public class UsuarioService {

    //Pasamos dependencias
    private final RegistroRepo usuarioRepo;
    private final UsuarioMapper usuarioMapper;
    //Constructor
    public UsuarioService(RegistroRepo usuarioRepo, UsuarioMapper usuarioMapper) {
        this.usuarioRepo = usuarioRepo;
        this.usuarioMapper = usuarioMapper;
    }


    //Crear nuevo Usuario
    public UsuarioDto crearusuario(UsuarioDto usuarioDto){
        //Convertir Dto a entidad
        Usuario usuario = usuarioMapper.toEntity(usuarioDto);
        //Guardar en la base de datos
        Usuario nuevoUsuario = usuarioRepo.save(usuario);
        //Convertir entidad -> Dto
        return usuarioMapper.toDto(nuevoUsuario);
    }

}
