package com.biblioteca.BibliotecaVirtual.dto;

import lombok.Data;

@Data
public class LoginRequest {
    private String correo;
    private String password;
}

