package com.codewithmosh.backusuario.Controllers;

import com.codewithmosh.backusuario.Dto.LoginDto;
import com.codewithmosh.backusuario.Dto.UsuarioDto;
import com.codewithmosh.backusuario.Mapper.UsuarioMapper;
import com.codewithmosh.backusuario.Services.CaptchaService;
import com.codewithmosh.backusuario.Services.LoginService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.View;

import java.util.Map;

@RestController
@RequestMapping("/api/login")
@CrossOrigin(origins = "*")
public class LoginController {
    private final LoginService loginService;
    private final UsuarioMapper usuarioMapper;
    private final CaptchaService captchaService;

    public LoginController(LoginService loginService, UsuarioMapper usuarioMapper, CaptchaService captchaService, View error) {
        this.loginService = loginService;
        this.usuarioMapper = usuarioMapper;
        this.captchaService = captchaService;
    }

    @PostMapping
    public ResponseEntity<?> login(@RequestBody LoginDto loginDto) {
        System.out.println("Token recibido en el backend: " + loginDto.getCaptchaToken());
        if(!captchaService.validarToken(loginDto.getCaptchaToken())){
            return ResponseEntity.badRequest().body(Map.of("message", "Captcha inválido"));
        }

        UsuarioDto usuarioDto = loginService.login(loginDto);
        return ResponseEntity.ok(usuarioDto);
    }
}
