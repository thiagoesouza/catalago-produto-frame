package br.edu.unilavras.catalogo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import br.edu.unilavras.catalogo.dto.AuthResponse;
import br.edu.unilavras.catalogo.dto.LoginRequest;
import br.edu.unilavras.catalogo.dto.RegisterRequest;
import br.edu.unilavras.catalogo.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
@Tag(name = "Autenticação", description = "Rotas públicas para registro e login. Devolvem o token JWT.")
public class AuthController {
    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Registra um novo usuário e devolve o token JWT")
    public AuthResponse registrar(@Valid @RequestBody RegisterRequest dados) {
        return authService.registrar(dados);
    }

    @PostMapping("/login")
    @Operation(summary = "Autentica o usuário e devolve o token JWT")
    public AuthResponse login(@Valid @RequestBody LoginRequest dados) {
        return authService.login(dados);
    }
}
