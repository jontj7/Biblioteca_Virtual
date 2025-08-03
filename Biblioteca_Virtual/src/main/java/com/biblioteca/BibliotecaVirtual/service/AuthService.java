package com.biblioteca.BibliotecaVirtual.service;

import com.biblioteca.BibliotecaVirtual.dto.LoginRequest;
import com.biblioteca.BibliotecaVirtual.dto.RegisterRequest;
import com.biblioteca.BibliotecaVirtual.dto.LoginResponse;
import com.biblioteca.BibliotecaVirtual.model.Usuario;
import com.biblioteca.BibliotecaVirtual.model.Rol;
import com.biblioteca.BibliotecaVirtual.model.RolNombre;
import com.biblioteca.BibliotecaVirtual.repository.UsuarioRepository;
import com.biblioteca.BibliotecaVirtual.repository.RolRepository;
import com.biblioteca.BibliotecaVirtual.security.JwtUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final RolRepository rolRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;

    public String registrar(RegisterRequest request) {
        if (usuarioRepository.existsByCorreo(request.getCorreo())) {
            throw new RuntimeException("El correo ya está registrado.");
        }

        Rol rolUsuario = rolRepository.findByNombre(RolNombre.USUARIO)
                .orElseThrow(() -> new RuntimeException("Rol USUARIO no existe"));

        Usuario usuario = Usuario.builder()
                .nombre(request.getNombre())
                .correo(request.getCorreo())
                .password(passwordEncoder.encode(request.getPassword()))
                .isActive(true)
                .roles(List.of(rolUsuario).stream().collect(java.util.stream.Collectors.toSet()))
                .build();

        usuarioRepository.save(usuario);
        return "Usuario registrado correctamente.";
    }

    public LoginResponse login(LoginRequest request) {
        Usuario usuario = usuarioRepository.findByCorreo(request.getCorreo())
                .orElseThrow(() -> new RuntimeException("Correo no registrado"));

        if (!usuario.getIsActive()) {
            throw new RuntimeException("Usuario inactivo.");
        }

        if (!passwordEncoder.matches(request.getPassword(), usuario.getPassword())) {
            throw new RuntimeException("Contraseña incorrecta.");
        }

        String token = jwtUtils.generateToken(
                usuario.getCorreo(),
                usuario.getRoles().stream().map(r -> r.getNombre().name()).toList()
        );



        return LoginResponse.builder()
                .token(token)
                .nombre(usuario.getNombre())
                .correo(usuario.getCorreo())
                .roles(usuario.getRoles().stream().map(r -> r.getNombre().name()).toList())
                .build();
    }
}
