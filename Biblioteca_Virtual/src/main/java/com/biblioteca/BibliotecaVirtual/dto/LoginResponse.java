package com.biblioteca.BibliotecaVirtual.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
@Builder
public class LoginResponse {
    private String token;
    private String correo;
    private String nombre;
    private List<String> roles;
}
