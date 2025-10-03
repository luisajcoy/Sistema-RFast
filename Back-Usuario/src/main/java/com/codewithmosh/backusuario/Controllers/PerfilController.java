package com.codewithmosh.backusuario.Controllers;

import com.codewithmosh.backusuario.Dto.PerfilDto;
import com.codewithmosh.backusuario.Services.PerfilService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/perfil")
@CrossOrigin(origins = "*")
public class PerfilController {
    private final PerfilService perfilService;

    public PerfilController(PerfilService perfilService) {
        this.perfilService = perfilService;
    }

    @GetMapping("/{numeroIdentificacion}")
    public ResponseEntity<PerfilDto> buscarPorIdentificacion(@PathVariable Long numeroIdentificacion){
        PerfilDto perfilDto = perfilService.buscarPorIdentificacion(numeroIdentificacion);
        return ResponseEntity.ok(perfilDto);
    }

}
