package com.codewithmosh.backusuario.Repository;

import com.codewithmosh.backusuario.Models.ResultadosOrden;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ResultadosRepo extends JpaRepository<ResultadosOrden, Long> {
    List<ResultadosOrden> findByOrden_NumeroOrden(String numeroOrden);
}
