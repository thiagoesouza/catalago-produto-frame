package br.edu.unilavras.catalogo.service;

import org.springframework.beans.factory.annotation.Autowired;
import br.edu.unilavras.catalogo.dto.AuthResponse;
import br.edu.unilavras.catalogo.dto.LoginRequest;
import br.edu.unilavras.catalogo.dto.RegisterRequest;
import br.edu.unilavras.catalogo.exception.CredenciaisInvalidasException;
import br.edu.unilavras.catalogo.exception.RegraNegocioException;
import br.edu.unilavras.catalogo.model.Usuario;
import br.edu.unilavras.catalogo.repository.UsuarioRepository;
import br.edu.unilavras.catalogo.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {
    @Autowired
    private UsuarioRepository usuarioRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private JwtService jwtService;

    @Transactional
    public AuthResponse registrar(RegisterRequest dados) {
        String email = dados.email().trim().toLowerCase();

        if (usuarioRepository.existsByEmail(email)) {
            throw new RegraNegocioException("Já existe um usuário com este e-mail");
        }

        Usuario usuario = new Usuario(dados.nome().trim(), email, passwordEncoder.encode(dados.senha()));
        usuarioRepository.save(usuario);

        return new AuthResponse(jwtService.gerarToken(email), usuario.getNome(), email);
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest dados) {
        String email = dados.email().trim().toLowerCase();

        Usuario usuario = usuarioRepository.findByEmail(email)
                .orElseThrow(CredenciaisInvalidasException::new);

        if (!passwordEncoder.matches(dados.senha(), usuario.getSenha())) {
            throw new CredenciaisInvalidasException();
        }

        return new AuthResponse(jwtService.gerarToken(email), usuario.getNome(), email);
    }
}
