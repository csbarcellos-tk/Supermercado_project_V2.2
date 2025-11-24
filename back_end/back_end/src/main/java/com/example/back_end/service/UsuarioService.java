package com.example.back_end.service;

import com.example.back_end.dto.UsuarioRequest;
import com.example.back_end.dto.UsuarioResponse;
import com.example.back_end.model.UsuarioModel;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import com.example.back_end.repository.UsuarioRepository;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private BCryptPasswordEncoder bCryptPasswordEncoder;

    // Create
    public UsuarioModel salvarUsuario(UsuarioRequest usuarioRequest) {
        // Verifica email único
        usuarioRepository.findByEmail(usuarioRequest.getEmail())
                .ifPresent(u -> {
                    throw new IllegalArgumentException("Email já cadastrado");
                });

        if (usuarioRequest.getSenha() == null || !usuarioRequest.getSenha().equals(usuarioRequest.getConfirmasenha())) {
            throw new IllegalArgumentException("Senhas não conferem");
        }

        UsuarioModel usuario = new UsuarioModel();
        usuario.setNome(usuarioRequest.getNome());
        usuario.setEmail(usuarioRequest.getEmail());
        String senhaCript = bCryptPasswordEncoder.encode(usuarioRequest.getSenha());
        usuario.setSenha(senhaCript);

        usuario.setConfirmasenha(senhaCript);

        return usuarioRepository.save(usuario);
    }

    public List<UsuarioResponse> listarTodos() {
        return usuarioRepository.findAll()
                .stream()
                .map(u -> new UsuarioResponse(u.getId(), u.getNome(), u.getEmail()))
                .collect(Collectors.toList());
    }

    public UsuarioResponse buscarPorId(UUID id) {
        UsuarioModel user = usuarioRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Usuário não encontrado com id: " + id));
        return new UsuarioResponse(user.getId(), user.getNome(), user.getEmail());
    }

    public UsuarioModel atualizarUsuario(UUID id, UsuarioRequest usuarioRequest) {
        UsuarioModel existente = usuarioRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Usuário não encontrado com id: " + id));

        if (usuarioRequest.getEmail() != null && !usuarioRequest.getEmail().equalsIgnoreCase(existente.getEmail())) {
            Optional<UsuarioModel> porEmail = usuarioRepository.findByEmail(usuarioRequest.getEmail());
            if (porEmail.isPresent() && !porEmail.get().getId().equals(id)) {
                throw new IllegalArgumentException("Email já cadastrado por outro usuário");
            }
            existente.setEmail(usuarioRequest.getEmail());
        }

        if (usuarioRequest.getNome() != null) {
            existente.setNome(usuarioRequest.getNome());
        }

        if (usuarioRequest.getSenha() != null && !usuarioRequest.getSenha().isBlank()) {
            if (!usuarioRequest.getSenha().equals(usuarioRequest.getConfirmasenha())) {
                throw new IllegalArgumentException("Senhas não conferem");
            }
            String senhaCript = bCryptPasswordEncoder.encode(usuarioRequest.getSenha());
            existente.setSenha(senhaCript);
            existente.setConfirmasenha(senhaCript);
        }

        return usuarioRepository.save(existente);
    }

    public void deletarUsuario(UUID id) {
        if (!usuarioRepository.existsById(id)) {
            throw new NoSuchElementException("Usuário não encontrado com id: " + id);
        }
        usuarioRepository.deleteById(id);
    }
}