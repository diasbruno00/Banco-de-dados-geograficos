'use client'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
import L from 'leaflet';
import 'leaflet-routing-machine';
import { useState, useEffect, useRef } from 'react';

// Fix de ícones padrão (igual)
const configurarIcones = () => {
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    });
};

// 🏟️ Ícones VISUAIS melhorados
const iconEstadio = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [35, 55], iconAnchor: [17, 55], popupAnchor: [0, -50]
});

const iconHospital = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [35, 55], iconAnchor: [17, 55], popupAnchor: [0, -50]
});

const iconDelegacia = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [35, 55], iconAnchor: [17, 55], popupAnchor: [0, -50]
});

// Componente Rota (LÓGICA IGUAL, visual melhor)
function RotaUnica({ inicio, fim, cor }) {
    const map = useMap();
    const routingRef = useRef(null);

    useEffect(() => {
        if (!inicio || !fim) return;

        routingRef.current = L.Routing.control({
            waypoints: [L.latLng(inicio), L.latLng(fim)],
            lineOptions: {
                styles: [{ 
                    color: cor, 
                    weight: 8,     // ← Mais grosso
                    dashArray: '20, 15',  // ← Mais elegante
                    opacity: 0.9   // ← Mais visível
                }]
            },
            addWaypoints: false,
            draggableWaypoints: false,
            show: false,
            createMarker: () => null
        }).addTo(map);

        return () => { if (routingRef.current) map.removeControl(routingRef.current); };
    }, [inicio, fim, map, cor]);

    return null;
}

export default function MapaSeguranca() {
    const [estadios, setEstadios] = useState([]);
    const [rotaAtiva, setRotaAtiva] = useState(null);

    // LÓGICA EXATA (só visual loading)
    useEffect(() => {
        configurarIcones();
        fetch('http://localhost:3100/api/estadios')
            .then(res => res.json())
            .then(data => setEstadios(data));
    }, []);

    const traçarTudo = (id) => {
        fetch(`http://localhost:3100/api/seguranca/${id}`)
            .then(res => res.json())
            .then(data => setRotaAtiva(data));
    };

    return (
        <div style={{ 
            height: '100vh', 
            width: '100%', 
            position: 'relative',
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
        }}>
            <MapContainer center={[-15.78, -47.92]} zoom={5} style={{ height: '100%', width: '100%' }}>
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

                {/* 🏟️ ESTÁDIOS - VISUAL LUXO */}
                {estadios.map(e => (
                    <Marker key={e.id} position={[e.lat, e.lon]} icon={iconEstadio}>
                        <Popup>
                            <div style={{
                                textAlign: 'center',
                                minWidth: '300px',
                                padding: '24px',
                                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                color: 'white',
                                borderRadius: '20px',
                                boxShadow: '0 20px 40px rgba(16,185,129,0.4)',
                                backdropFilter: 'blur(10px)'
                            }}>
                                <div style={{ 
                                    fontSize: '28px', 
                                    fontWeight: 'bold',
                                    marginBottom: '16px',
                                    textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                                }}>
                                    ⚽ {e.nome}
                                </div>
                                
                                <div style={{
                                    background: 'rgba(255,255,255,0.2)',
                                    padding: '12px 16px',
                                    borderRadius: '12px',
                                    marginBottom: '24px',
                                    fontSize: '16px',
                                    backdropFilter: 'blur(5px)'
                                }}>
                                    🏟️ {e.time || 'Sem time'}
                                </div>

                                <button 
                                    onClick={() => traçarTudo(e.id)}
                                    style={{
                                        background: 'linear-gradient(45deg, #ef4444, #dc2626)',
                                        color: 'white',
                                        border: 'none',
                                        padding: '16px 32px',
                                        borderRadius: '16px',
                                        cursor: 'pointer',
                                        fontSize: '18px',
                                        fontWeight: 'bold',
                                        width: '100%',
                                        boxShadow: '0 12px 30px rgba(239,68,68,0.5)',
                                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                        textTransform: 'uppercase',
                                        letterSpacing: '1px'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.transform = 'translateY(-4px) scale(1.02)';
                                        e.target.style.boxShadow = '0 20px 40px rgba(239,68,68,0.7)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.transform = 'translateY(0) scale(1)';
                                        e.target.style.boxShadow = '0 12px 30px rgba(239,68,68,0.5)';
                                    }}
                                >
                                    🛡️ Ativar Protocolo de Segurança
                                </button>
                            </div>
                        </Popup>
                    </Marker>
                ))}

                {/* 🗺️ ROTAS - VISUAL PREMIUM */}
                {rotaAtiva && (
                    <>
                        {/* Hospital */}
                        <RotaUnica 
                            inicio={[rotaAtiva.estadioLat, rotaAtiva.estadioLon]} 
                            fim={[rotaAtiva.hospitalLat, rotaAtiva.hospitalLon]} 
                            cor="#dc2626" 
                        />
                        <Marker position={[rotaAtiva.hospitalLat, rotaAtiva.hospitalLon]} icon={iconHospital}>
                            <Popup>
                                <div style={{
                                    textAlign: 'center',
                                    minWidth: '260px',
                                    padding: '20px',
                                    background: 'linear-gradient(135deg, #dc2626, #b91c1c)',
                                    color: 'white',
                                    borderRadius: '16px',
                                    boxShadow: '0 15px 35px rgba(220,38,38,0.5)'
                                }}>
                                    <div style={{ fontSize: '26px', fontWeight: 'bold', marginBottom: '12px' }}>
                                        🏥 {rotaAtiva.hospitalNome}
                                    </div>
                                </div>
                            </Popup>
                        </Marker>

                        {/* Delegacia */}
                        <RotaUnica 
                            inicio={[rotaAtiva.estadioLat, rotaAtiva.estadioLon]} 
                            fim={[rotaAtiva.delegaciaLat, rotaAtiva.delegaciaLon]} 
                            cor="#1e40af" 
                        />
                        <Marker position={[rotaAtiva.delegaciaLat, rotaAtiva.delegaciaLon]} icon={iconDelegacia}>
                            <Popup>
                                <div style={{
                                    textAlign: 'center',
                                    minWidth: '260px',
                                    padding: '20px',
                                    background: 'linear-gradient(135deg, #1e40af, #1e3a8a)',
                                    color: 'white',
                                    borderRadius: '16px',
                                    boxShadow: '0 15px 35px rgba(30,64,175,0.5)'
                                }}>
                                    <div style={{ fontSize: '26px', fontWeight: 'bold', marginBottom: '12px' }}>
                                        🚓 {rotaAtiva.delegaciaNome}
                                    </div>
                                </div>
                            </Popup>
                        </Marker>
                    </>
                )}
            </MapContainer>
        </div>
    );
}
