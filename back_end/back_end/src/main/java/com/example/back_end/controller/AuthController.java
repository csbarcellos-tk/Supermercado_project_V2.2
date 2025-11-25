package com.example.back_end.controller;

import com.example.back_end.model.FuncionarioModel;
import com.example.back_end.repository.FuncionarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private FuncionarioRepository funcionarioRepository;

    private BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @PostMapping("/login") 
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String senha = credentials.get("senha");

        Optional<FuncionarioModel> funcionarioOpt = funcionarioRepository.findByEmail(email);
        if (funcionarioOpt.isPresent()) {
            FuncionarioModel funcionario = funcionarioOpt.get();
            if (passwordEncoder.matches(senha, funcionario.getSenha())) {
                Map<String, Object> response = new HashMap<>();
                response.put("token", "fake-jwt-token-" + funcionario.getId());
                response.put("funcionario", Map.of(
                    "id", funcionario.getId(),
                    "nome", funcionario.getNome(),
                    "email", funcionario.getEmail(),
                    "cargo", funcionario.getCargo()
                ));
                return ResponseEntity.ok(response);
            } else {
                return ResponseEntity.status(401).body(Map.of("message", "Senha incorreta."));
            }
        } else {
            return ResponseEntity.status(404).body(Map.of("message", "Funcionário não encontrado."));
        }
    }
}