package com.example.back_end.service;

import com.example.back_end.dto.FuncionarioRequest;
import com.example.back_end.dto.FuncionarioResponse;
import com.example.back_end.model.FuncionarioModel;
import com.example.back_end.repository.FuncionarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.NoSuchElementException;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class FuncionarioService {

    @Autowired
    private FuncionarioRepository funcionarioRepository;

    // Create
    public FuncionarioModel salvarFuncionario(FuncionarioRequest request) {
        FuncionarioModel f = new FuncionarioModel();
        f.setNome(request.getNome());
        f.setCargo(request.getCargo());
        f.setDataAdmissao(request.getDataAdmissao());
        f.setSalario(request.getSalario());
        return funcionarioRepository.save(f);
    }

    // Read all
    public List<FuncionarioResponse> listarTodos() {
        return funcionarioRepository.findAll()
                .stream()
                .map(f -> new FuncionarioResponse(f.getId(), f.getNome(), f.getCargo(), f.getDataAdmissao(),
                        f.getSalario()))
                .collect(Collectors.toList());
    }

    // Read by id
    public FuncionarioResponse buscarPorId(UUID id) {
        FuncionarioModel f = funcionarioRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Funcionário não encontrado com id: " + id));
        return new FuncionarioResponse(f.getId(), f.getNome(), f.getCargo(), f.getDataAdmissao(), f.getSalario());
    }

    // Update
    public FuncionarioModel atualizarFuncionario(UUID id, FuncionarioRequest request) {
        FuncionarioModel existente = funcionarioRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Funcionário não encontrado com id: " + id));

        if (request.getNome() != null)
            existente.setNome(request.getNome());
        if (request.getCargo() != null)
            existente.setCargo(request.getCargo());
        if (request.getDataAdmissao() != null)
            existente.setDataAdmissao(request.getDataAdmissao());
        // salario 0.0 é um valor válido; se quiser diferenciar "não enviado", mude para
        // Double e null-check
        existente.setSalario(request.getSalario());

        return funcionarioRepository.save(existente);
    }

    // Delete
    public void deletarFuncionario(UUID id) {
        if (!funcionarioRepository.existsById(id)) {
            throw new NoSuchElementException("Funcionário não encontrado com id: " + id);
        }
        funcionarioRepository.deleteById(id);
    }
}