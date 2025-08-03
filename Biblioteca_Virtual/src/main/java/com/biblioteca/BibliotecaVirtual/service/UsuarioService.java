package com.biblioteca.BibliotecaVirtual.service;

import com.biblioteca.BibliotecaVirtual.dto.UsuarioRequest;
import com.biblioteca.BibliotecaVirtual.dto.UsuarioResponse;
import com.biblioteca.BibliotecaVirtual.model.Rol;
import com.biblioteca.BibliotecaVirtual.model.RolNombre;
import com.biblioteca.BibliotecaVirtual.model.Usuario;
import com.biblioteca.BibliotecaVirtual.repository.RolRepository;
import com.biblioteca.BibliotecaVirtual.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final RolRepository rolRepository;
    private final PasswordEncoder passwordEncoder;

    // ✅ Lista todos los usuarios (como DTO)
    public List<UsuarioResponse> listarUsuarios() {
        return usuarioRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // ✅ Crea un usuario normal (rol USUARIO)
    public String crearUsuario(UsuarioRequest request) {
        if (usuarioRepository.existsByCorreo(request.getCorreo())) {
            return "⚠️ El correo ya está registrado.";
        }

        Rol rolUsuario = rolRepository.findByNombre(RolNombre.USUARIO)
                .orElseThrow(() -> new RuntimeException("Rol USUARIO no encontrado"));

        Usuario nuevoUsuario = Usuario.builder()
                .nombre(request.getNombre())
                .correo(request.getCorreo())
                .password(passwordEncoder.encode(request.getPassword()))
                .isActive(true)
                .roles(Set.of(rolUsuario))
                .build();

        usuarioRepository.save(nuevoUsuario);
        return "✅ Usuario creado correctamente.";
    }

    // ✅ Activa o desactiva un usuario
    public String activarODesactivar(Integer id) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        boolean nuevoEstado = !usuario.getIsActive();
        usuario.setIsActive(nuevoEstado);
        usuarioRepository.save(usuario);

        return nuevoEstado ? "✅ Usuario activado" : "⛔ Usuario desactivado";
    }

    // ✅ Devuelve estadísticas simples
    public String obtenerEstadisticas() {
        long total = usuarioRepository.count();
        long activos = usuarioRepository.countByIsActiveTrue();
        long inactivos = usuarioRepository.countByIsActiveFalse();

        return String.format("📊 Total: %d | Activos: %d | Inactivos: %d", total, activos, inactivos);
    }

    // ✅ Utilidad: convertir Usuario -> UsuarioResponse
    private UsuarioResponse mapToResponse(Usuario usuario) {
        return UsuarioResponse.builder()
                .id(usuario.getId().intValue())
                .nombre(usuario.getNombre())
                .correo(usuario.getCorreo())
                .isActive(usuario.getIsActive())
                .roles(
                        usuario.getRoles().stream()
                                .map(rol -> rol.getNombre().name()) // Asegura que devuelva "ADMIN", "USUARIO", etc.
                                .collect(Collectors.toList())
                )
                .build();
    }
}
