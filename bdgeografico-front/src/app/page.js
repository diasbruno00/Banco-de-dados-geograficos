'use client';

import dynamic from 'next/dynamic';
import Head from 'next/head';
import 'bootstrap/dist/css/bootstrap.min.css';

const MapaDinamico = dynamic(() => import('./components/MapaSeguranca'), {
  ssr: false,
  loading: () => (
    <div
      className="vh-100 d-flex align-items-center justify-content-center"
      style={{
        background:
          'radial-gradient(1000px 500px at 10% -20%, rgba(77,171,247,0.15), transparent 60%), #0f0f0f',
      }}
    >
      <div className="text-center text-white">
        <div
          className="spinner-border text-white mb-4"
          style={{ width: '3rem', height: '3rem' }}
          role="status"
        />
        <h2 className="display-5 fw-bold mb-2">SBDG 2026</h2>
        <p className="fs-6 opacity-75 mb-0">
          Carregando sistema geoespacial...
        </p>
      </div>
    </div>
  ),
});

export default function Home() {
  return (
    <>
      <Head>
        <title>SBDG - Sistema Brasileiro de Dados Geoespaciais</title>

        {/* Fonte técnica */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </Head>

      {/* NAVBAR */}
      <nav
        className="navbar navbar-expand-lg navbar-dark fixed-top py-0"
        style={{
          background:
            'radial-gradient(1200px 600px at 10% -20%, rgba(77,171,247,0.15), transparent 60%), #0f0f0f',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="container px-4">
          <a className="navbar-brand fw-bold h5 mb-0" href="#">
            SBDG • GeoEmergência
          </a>

          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link px-3 py-2 rounded fw-semibold" href="#mapa">
                  Mapa
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section
        className="min-vh-100 d-flex align-items-center pt-5"
        style={{
          marginTop: '76px',
          background:
            'radial-gradient(1200px 600px at 10% -20%, rgba(77,171,247,0.18), transparent 60%), #0f0f0f',
        }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7 mb-5 mb-lg-0">
              <h1 className="display-2 fw-bold mb-4 lh-1 text-white">
                Sistema de Apoio
                <br />
                <span style={{ color: '#4dabf7' }}>a Emergências</span>
              </h1>

              <p className="fs-4 text-white-50 mb-5">
                Análise geoespacial de rotas críticas para estádios brasileiros
              </p>

              <div className="row g-3 mb-5">
                {[
                  ['20', 'Estádios'],
                  ['500+', 'Pontos'],
                  ['99.9%', 'Uptime'],
                ].map(([valor, label]) => (
                  <div className="col-md-4" key={label}>
                    <div className="glass text-center p-4 rounded-4 hover-scale">
                      <div className="h3 fw-bold text-white mb-1">{valor}</div>
                      <div className="text-white-50 small">{label}</div>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="#mapa"
                className="btn btn-outline-light btn-lg px-5 py-3 fw-bold rounded-pill"
              >
                🗺️ Acessar Plataforma
              </a>
            </div>

            <div className="col-lg-5">
              <div className="glass rounded-4 p-5 hover-scale">
                <h5 className="fw-bold text-white mb-4 text-center">
                  Tecnologias
                </h5>

                <div className="row g-3 text-center">
                  {[
                    ['PostGIS 3.4', 'Banco Espacial'],
                    ['Spring Boot', 'Backend'],
                    ['React 18', 'Frontend'],
                    ['Leaflet', 'Mapas'],
                  ].map(([title, desc]) => (
                    <div className="col-6" key={title}>
                      <div className="p-3">
                        <div className="fw-bold text-white small mb-1">
                          {title}
                        </div>
                        <div className="text-white-50 tiny">{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEPARADOR */}
      <div
        style={{
          height: '1px',
          background:
            'linear-gradient(to right, transparent, rgba(255,255,255,0.25), transparent)',
        }}
      />

      {/* MAPA */}
      <section id="mapa" className="py-5" style={{ background: '#0f0f0f' }}>
        <div className="container-fluid px-4">
          <MapaDinamico />
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="py-5"
        style={{
          background:
            'linear-gradient(to top, rgba(255,255,255,0.04), transparent), #0f0f0f',
        }}
      >
        <div className="container text-center">
          <h5 className="fw-bold text-white mb-1">SBDG 2026</h5>
          <p className="text-white-50 small mb-0">
            Projeto acadêmico • ICEA • UFOP
          </p>
        </div>
      </footer>

      {/* STYLES */}
      <style jsx global>{`
        body {
          font-family: 'Inter', system-ui, sans-serif;
          background: #0f0f0f;
        }

        .glass {
          background: rgba(15, 15, 15, 0.6);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .hover-scale {
          transition: all 0.35s ease;
        }

        .hover-scale:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 25px 50px rgba(77, 171, 247, 0.25);
        }

        .nav-link {
          transition: all 0.25s ease;
        }

        .nav-link:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .btn-outline-light {
          transition: all 0.3s ease;
        }

        .btn-outline-light:hover {
          background: white;
          color: #0f0f0f;
          box-shadow: 0 0 30px rgba(255, 255, 255, 0.35);
        }

        .tiny {
          font-size: 0.75rem;
        }

        @media (max-width: 768px) {
          .display-2 {
            font-size: 3rem !important;
          }
        }
      `}</style>
    </>
  );
}
