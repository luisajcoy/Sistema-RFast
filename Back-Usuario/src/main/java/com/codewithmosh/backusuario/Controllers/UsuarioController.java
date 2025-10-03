package com.codewithmosh.backusuario.Controllers;

import com.codewithmosh.backusuario.Dto.UsuarioDto;
import com.codewithmosh.backusuario.Services.UsuarioService;
import org.apache.coyote.Response;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "*")
public class UsuarioController {
    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @PostMapping
    public ResponseEntity<UsuarioDto> GuardarUsuario(@RequestBody UsuarioDto usuariodto){
        UsuarioDto nuevoUsuario = usuarioService.crearusuario(usuariodto);
        return ResponseEntity.ok(nuevoUsuario);
    }






}
