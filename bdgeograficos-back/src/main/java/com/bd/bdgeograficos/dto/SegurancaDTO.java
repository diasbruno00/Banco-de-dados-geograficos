package com.bd.bdgeograficos.dto;

public record SegurancaDTO(
        String estadioNome,
        double estadioLat,
        double estadioLon,
        String hospitalNome,
        double hospitalLat,
        double hospitalLon,
        String delegaciaNome,
        double delegaciaLat,
        double delegaciaLon
) {
}
