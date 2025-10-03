package com.codewithmosh.backusuario.Services;

import com.codewithmosh.backusuario.Dto.PerfilDto;
import com.codewithmosh.backusuario.Mapper.PerfilMapper;
import com.codewithmosh.backusuario.Repository.RegistroRepo;
import org.springframework.stereotype.Service;

@Service
public class PerfilService {
    private final RegistroRepo usuarioRepo;
    private final PerfilMapper perfilMapper;

    public PerfilService(RegistroRepo usuarioRepo, PerfilMapper perfilMapper) {
        this.usuarioRepo = usuarioRepo;
        this.perfilMapper = perfilMapper;
    }

    //Buscar usuario por identificacion
    public PerfilDto buscarPorIdentificacion(Long numeroIdentificacion){
        return usuarioRepo.findByNumeroIdentificacion(numeroIdentificacion)
                .map(perfilMapper::toDto)
                .orElseThrow(()-> new RuntimeException("Usuario no encontrado"));
    }

}
