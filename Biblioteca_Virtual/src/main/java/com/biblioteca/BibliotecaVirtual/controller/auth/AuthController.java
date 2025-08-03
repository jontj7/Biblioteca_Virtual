package com.biblioteca.BibliotecaVirtual.controller.auth;

import com.biblioteca.BibliotecaVirtual.dto.LoginRequest;
import com.biblioteca.BibliotecaVirtual.dto.LoginResponse;
import com.biblioteca.BibliotecaVirtual.dto.RegisterRequest;
import com.biblioteca.BibliotecaVirtual.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public String register(@RequestBody RegisterRequest request) {
        return authService.registrar(request);
    }

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }
}
