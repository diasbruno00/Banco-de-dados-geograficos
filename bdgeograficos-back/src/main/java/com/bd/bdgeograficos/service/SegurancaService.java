package com.bd.bdgeograficos.service;

import com.bd.bdgeograficos.dto.EstadioDTO;
import com.bd.bdgeograficos.dto.SegurancaDTO;
import com.bd.bdgeograficos.repository.SegurancaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SegurancaService {

    @Autowired
    private SegurancaRepository repository;


    public List<EstadioDTO> listarTodosEstadios() {
        return repository.listarTodos();
    }


    public SegurancaDTO obterDadosSeguranca(Long estadioId) {

        return repository.buscarRecursosCompletos(estadioId);
    }
}
