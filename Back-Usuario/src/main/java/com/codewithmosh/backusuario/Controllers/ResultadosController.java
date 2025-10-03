package com.codewithmosh.backusuario.Controllers;

import com.codewithmosh.backusuario.Dto.ResultadosDto;
import com.codewithmosh.backusuario.Models.ResultadosOrden;
import com.codewithmosh.backusuario.Services.ResultadosService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping
@CrossOrigin(origins = "*")
public class ResultadosController {
    private final ResultadosService resultadosService;

    public ResultadosController(ResultadosService resultadosService) {
        this.resultadosService = resultadosService;
    }

    @GetMapping("/{numeroOrden}/resultados")
    public ResponseEntity<List<ResultadosDto>> resultadoPorOrden(@PathVariable String numeroOrden) {
        List<ResultadosDto> resultados = resultadosService.resultadosPorOrden(numeroOrden);
        return ResponseEntity.ok(resultados);
    }




}
