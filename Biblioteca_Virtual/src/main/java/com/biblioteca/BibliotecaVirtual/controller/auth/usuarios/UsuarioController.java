package com.biblioteca.BibliotecaVirtual.controller.auth.usuarios;

import com.biblioteca.BibliotecaVirtual.dto.UsuarioRequest;
import com.biblioteca.BibliotecaVirtual.dto.UsuarioResponse;
import com.biblioteca.BibliotecaVirtual.service.UsuarioService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;



import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
@RequiredArgsConstructor
public class UsuarioController {

    private final UsuarioService usuarioService;

    @PostMapping("/crear")
    public String crearUsuario(@RequestBody UsuarioRequest request) {
        return usuarioService.crearUsuario(request);
    }
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping
    public List<UsuarioResponse> listarUsuarios() {
        return usuarioService.listarUsuarios();
    }
    @PreAuthorize("hasRole('ADMIN')")
    @PatchMapping("/estado/{id}")
    public String cambiarEstado(@PathVariable Integer id) {
        return usuarioService.activarODesactivar(id);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/estadisticas")
    public String estadisticas() {
        return usuarioService.obtenerEstadisticas();
    }
}
