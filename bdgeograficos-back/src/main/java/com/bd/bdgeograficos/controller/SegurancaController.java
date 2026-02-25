package com.bd.bdgeograficos.controller;

import com.bd.bdgeograficos.dto.EstadioDTO;
import com.bd.bdgeograficos.dto.SegurancaDTO;
import com.bd.bdgeograficos.repository.SegurancaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class SegurancaController {
    @Autowired
    private SegurancaRepository repository;

    @GetMapping("/estadios")
    public List<EstadioDTO> getEstadios() { return repository.listarTodos(); }

    @GetMapping("/seguranca/{id}")
    public SegurancaDTO getSeguranca(@PathVariable Long id) {
        return repository.buscarRecursosCompletos(id);
    }

}

