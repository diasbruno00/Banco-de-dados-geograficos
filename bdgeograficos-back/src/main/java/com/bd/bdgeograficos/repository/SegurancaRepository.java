package com.bd.bdgeograficos.repository;

import com.bd.bdgeograficos.dto.EstadioDTO;
import com.bd.bdgeograficos.dto.SegurancaDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class SegurancaRepository {

    @Autowired
    private JdbcTemplate jdbc;

    public List<EstadioDTO> listarTodos() {
        return jdbc.query("SELECT id, nome, time_principal, ST_Y(geom) as lat, ST_X(geom) as lon FROM estadios",
                (rs, rowNum) -> new EstadioDTO(rs.getLong("id"), rs.getString("nome"), rs.getString("time_principal"), rs.getDouble("lat"), rs.getDouble("lon")));
    }

    // No SegurancaRepository.java
    public SegurancaDTO buscarRecursosCompletos(Long id) {
        String sql = """
        SELECT 
            e.nome as estadioNome, ST_Y(e.geom) as estadioLat, ST_X(e.geom) as estadioLon,
            h.nome as hospitalNome, ST_Y(h.geom) as hospitalLat, ST_X(h.geom) as hospitalLon,
            d.nome as delegaciaNome, ST_Y(d.geom) as delegaciaLat, ST_X(d.geom) as delegaciaLon
        FROM estadios e
        CROSS JOIN LATERAL (
            SELECT nome, geom FROM hospitais ORDER BY geom <-> e.geom LIMIT 1
        ) h
        CROSS JOIN LATERAL (
            SELECT nome, geom FROM delegacias_final d ORDER BY geom <-> e.geom LIMIT 1
        ) d
        WHERE e.id = ?
    """;
        return jdbc.queryForObject(sql, (rs, rowNum) -> new SegurancaDTO(
                rs.getString("estadioNome"),
                rs.getDouble("estadioLat"),
                rs.getDouble("estadioLon"),
                rs.getString("hospitalNome"),
                rs.getDouble("hospitalLat"),
                rs.getDouble("hospitalLon"),
                rs.getString("delegaciaNome"),
                rs.getDouble("delegaciaLat"),
                rs.getDouble("delegaciaLon")
        ), id);
    }
}
