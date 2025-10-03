package com.codewithmosh.backusuario.Controllers;

import com.codewithmosh.backusuario.Dto.OrdenDto;
import com.codewithmosh.backusuario.Services.OrdenService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ordenes")
@CrossOrigin(origins = "*")
public class OrdenController {
    private final OrdenService ordenService;
    public OrdenController(OrdenService ordenService) {
        this.ordenService = ordenService;
    }

    @GetMapping("/{numeroIdentificacion}")
    public ResponseEntity<List<OrdenDto>> ObtenerOrdenes(@PathVariable Long numeroIdentificacion){
        List<OrdenDto> ordenes = ordenService.obtenerOrdenes(numeroIdentificacion);
        return ResponseEntity.ok(ordenes);
    }

    @GetMapping("/filtrar")
    public ResponseEntity<List<OrdenDto>> ObtenerOrdenesPorNumeroOrden(
            @RequestParam String numeroOrden, @RequestParam Long numeroIdentificacion ){
        List<OrdenDto> ordenes = ordenService.filtrarOrdenes(numeroOrden, numeroIdentificacion);
        if(ordenes.isEmpty()){
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(ordenes);
    }

    @GetMapping("/filtrarPorMes")
    public ResponseEntity<List<OrdenDto>> ObtenerOrdenesPorMes(@RequestParam Long numeroIdentificacion,
                                                               @RequestParam int mes,
                                                               @RequestParam int anio){
        List<OrdenDto> ordenes = ordenService.filtrarPorMes(numeroIdentificacion, mes, anio);
        if(ordenes.isEmpty()){
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(ordenes);
    }

    @GetMapping("/ordenarAscDesc")
    public ResponseEntity<List<OrdenDto>> ordenarPorFecha(@RequestParam Long numeroIdentificacion,
                                                          @RequestParam(defaultValue = "desc") String orden){
        List<OrdenDto> ordenes = ordenService.listarPorFecha(numeroIdentificacion, orden);
        return ResponseEntity.ok(ordenes);
    }
}
