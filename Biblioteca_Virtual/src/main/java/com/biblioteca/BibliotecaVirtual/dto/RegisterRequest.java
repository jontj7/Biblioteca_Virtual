package com.biblioteca.BibliotecaVirtual.dto;
import lombok.Data;

@Data
public class RegisterRequest {
    private String nombre;
    private String correo;
    private String password;
}

