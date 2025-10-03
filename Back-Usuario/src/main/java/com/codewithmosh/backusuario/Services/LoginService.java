package com.codewithmosh.backusuario.Services;

import com.codewithmosh.backusuario.Dto.LoginDto;
import com.codewithmosh.backusuario.Dto.UsuarioDto;
import com.codewithmosh.backusuario.Mapper.UsuarioMapper;
import com.codewithmosh.backusuario.Models.Usuario;
import com.codewithmosh.backusuario.Repository.RegistroRepo;
import org.springframework.stereotype.Service;

@Service
public class LoginService {
    private final RegistroRepo registroRepo;
    private final UsuarioMapper usuarioMapper;

    public LoginService(RegistroRepo registroRepo, UsuarioMapper usuarioMapper) {
        this.registroRepo = registroRepo;
        this.usuarioMapper = usuarioMapper;
    }

    public UsuarioDto login(LoginDto loginDto) {
        // Buscar el usuario por número de identificación
        Usuario usuario = registroRepo.findByTipoIdentificacionAndNumeroIdentificacionAndFechaNacimiento(
                Usuario.Tipo.valueOf(loginDto.getTipoIdentificacion()),
                loginDto.getNumeroIdentificacion(),
                loginDto.getFechaNacimiento())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        // Verificar la contraseña
        if (!usuario.getNumeroIdentificacion().equals(loginDto.getNumeroIdentificacion())) {
            throw new RuntimeException("Usuario no registrado");
        }

        // Convertir la entidad a DTO y devolverla
        return usuarioMapper.toDto(usuario);
    }
}
