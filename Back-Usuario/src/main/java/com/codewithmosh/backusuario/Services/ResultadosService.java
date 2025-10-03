package com.codewithmosh.backusuario.Services;

import com.codewithmosh.backusuario.Dto.ResultadosDto;
import com.codewithmosh.backusuario.Mapper.ResultadosMapper;
import com.codewithmosh.backusuario.Models.Orden;
import com.codewithmosh.backusuario.Models.ResultadosOrden;
import com.codewithmosh.backusuario.Repository.RegistroOrden;
import com.codewithmosh.backusuario.Repository.ResultadosRepo;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class ResultadosService {
    private final ResultadosRepo resultadosRepo;
    private final ResultadosMapper resultadosMapper;
    private final RegistroOrden registroOrden;

    public ResultadosService(ResultadosRepo resultadosRepo, ResultadosMapper resultadosMapper, RegistroOrden registroOrden) {
        this.resultadosRepo = resultadosRepo;
        this.resultadosMapper = resultadosMapper;
        this.registroOrden = registroOrden;
    }

    //metodo para llamar por numeroOrden
    public List<ResultadosDto> resultadosPorOrden(String numeroOrden) {
        List<ResultadosOrden> resultados = resultadosRepo.findByOrden_NumeroOrden(numeroOrden);
        return resultadosMapper.toDtoList(resultados);
    }





}
