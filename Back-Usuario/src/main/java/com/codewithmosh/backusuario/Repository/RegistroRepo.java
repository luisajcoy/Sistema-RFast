package com.codewithmosh.backusuario.Repository;

import com.codewithmosh.backusuario.Models.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RegistroRepo extends JpaRepository<Usuario, Long> {

    Optional<Usuario> findByTipoIdentificacionAndNumeroIdentificacionAndFechaNacimiento(Usuario. Tipo tipoIdentificacion, Long numeroIdentificacion, java.time.LocalDate fechaNacimiento);
    Optional<Usuario> findByNumeroIdentificacion(Long numeroIdentificacion);
}
