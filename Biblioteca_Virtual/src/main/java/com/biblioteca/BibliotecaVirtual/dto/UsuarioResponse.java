package com.biblioteca.BibliotecaVirtual.dto;

import lombok.Builder;
import lombok.Data;
import java.util.List;

@Data
@Builder
public class UsuarioResponse {
    private Integer id;
    private String nombre;
    private String correo;
    private Boolean isActive;
    private List<String> roles;
}
