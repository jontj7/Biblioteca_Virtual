package com.biblioteca.BibliotecaVirtual.repository;

import com.biblioteca.BibliotecaVirtual.model.Rol;
import com.biblioteca.BibliotecaVirtual.model.RolNombre;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RolRepository extends JpaRepository<Rol, Long> {
    Optional<Rol> findByNombre(RolNombre nombre);
}
