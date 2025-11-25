package com.example.back_end.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FuncionarioRequest {
    private String nome;
    private String email;
    private String senha;
    private String cargo;
    private LocalDate dataAdmissao;
    private double salario;
}