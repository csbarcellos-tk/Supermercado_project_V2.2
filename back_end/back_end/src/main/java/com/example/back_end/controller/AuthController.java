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

    @PostMapping("/registrar")
    public ResponseEntity<?> registrar(@RequestBody Map<String, Object> dados) {
        try {
            String email = (String) dados.get("email");
            
            // Verifica se o email já existe
            Optional<FuncionarioModel> funcionarioExistente = funcionarioRepository.findByEmail(email);
            if (funcionarioExistente.isPresent()) {
                return ResponseEntity.status(409).body(Map.of("message", "Email já cadastrado."));
            }

            // Cria novo funcionário
            FuncionarioModel novoFuncionario = new FuncionarioModel();
            novoFuncionario.setNome((String) dados.get("nome"));
            novoFuncionario.setEmail(email);
            novoFuncionario.setSenha(passwordEncoder.encode((String) dados.get("senha")));
            novoFuncionario.setCargo((String) dados.getOrDefault("cargo", "Funcionário"));
            novoFuncionario.setSalario(dados.get("salario") != null ? 
                ((Number) dados.get("salario")).doubleValue() : 0.0);
            novoFuncionario.setDataAdmissao(java.time.LocalDate.now());

            // Salva no banco
            FuncionarioModel funcionarioSalvo = funcionarioRepository.save(novoFuncionario);

            // Retorna resposta com token
            Map<String, Object> response = new HashMap<>();
            response.put("token", "fake-jwt-token-" + funcionarioSalvo.getId());
            response.put("funcionario", Map.of(
                "id", funcionarioSalvo.getId(),
                "nome", funcionarioSalvo.getNome(),
                "email", funcionarioSalvo.getEmail(),
                "cargo", funcionarioSalvo.getCargo()
            ));
            response.put("message", "Cadastro realizado com sucesso!");

            return ResponseEntity.status(201).body(response);
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("message", "Erro ao registrar: " + e.getMessage()));
        }
    }
}