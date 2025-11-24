package com.example.back_end.controller;

import com.example.back_end.model.UsuarioModel;
import com.example.back_end.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*") // Permitir requisições de qualquer origem
public class AuthController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody UsuarioModel usuario) {
        Optional<UsuarioModel> usuarioOpt = usuarioRepository.findByEmail(usuario.getEmail());
        if (usuarioOpt.isPresent()) {
            UsuarioModel usuarioEncontrado = usuarioOpt.get();
            if (usuarioEncontrado.getSenha().equals(usuario.getSenha())) {
                return ResponseEntity.ok("Login bem-sucedido!");
            } else {
                return ResponseEntity.status(401).body("Senha incorreta.");
            }
        } else {
            return ResponseEntity.status(404).body("Usuário não encontrado.");
        }
    }
}