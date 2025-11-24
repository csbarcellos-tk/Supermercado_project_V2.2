package com.example.back_end.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.UUID;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FuncionarioResponse {
    private UUID id;
    private String nome;
    private String cargo;
    private LocalDate dataAdmissao;
    private double salario;
}
