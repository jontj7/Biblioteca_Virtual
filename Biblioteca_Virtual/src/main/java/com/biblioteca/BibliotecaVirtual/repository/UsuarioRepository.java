package com.biblioteca.BibliotecaVirtual.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.biblioteca.BibliotecaVirtual.model.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Integer> {

    boolean existsByCorreo(String correo);

    Optional<Usuario> findByCorreo(String correo);

    // 👇 Métodos personalizados para estadísticas
    long countByIsActiveTrue();

    long countByIsActiveFalse();
}
