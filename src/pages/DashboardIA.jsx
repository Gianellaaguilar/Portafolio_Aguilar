import { openExternalLink } from '../utils/openLink.js'
import { LINKS } from '../data/links.js'

function DashboardIA() {
  const tags = ['Lovable', 'Data Visualization']

  return (
    <section className="page-section py-5 bg-light">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 className="fw-bold">Dashboard de Accidentes de Tránsito</h2>
          <div className="divider mx-auto"></div>
          <p className="text-muted mt-3">Desarrollado con IA usando Lovable</p>
        </div>

        <div className="row g-5 align-items-center">
          <div className="col-lg-7" data-aos="fade-up" data-aos-delay="100">
            <div className="dashboard-preview rounded-4 overflow-hidden shadow-lg">
              <img
                src="/lovable.jpg"
                alt="Dashboard de Accidentes de Tránsito"
                className="img-fluid w-100"
                onError={(e) => { e.target.src = 'https://placehold.co/1200x700/8b5cf6/ffffff?text=Dashboard+IA+Preview' }}
              />
            </div>
          </div>

          <div className="col-lg-5" data-aos="fade-up" data-aos-delay="200">
            <div className="glass-card p-4 h-100">
              <div className="d-flex align-items-center mb-3">
                <div className="achievement-icon me-3" style={{ width: '60px', height: '60px', fontSize: '1.5rem' }}>
                  <i className="bi bi-robot"></i>
                </div>
                <h3 className="fw-bold mb-0 h4">Análisis interactivo</h3>
              </div>
              <p className="text-muted">
                Dashboard web interactivo generado con Lovable para explorar datos de accidentes de tránsito. Incluye filtros dinámicos, gráficos de tendencias y una interfaz moderna que facilita identificar patrones y zonas críticas.
              </p>
              <div className="mb-4">
                {tags.map((tag) => (
                  <span key={tag} className="tech-badge" style={{ fontSize: '0.75rem' }}>
                    {tag}
                  </span>
                ))}
              </div>
              <button onClick={() => openExternalLink(LINKS.lovableDashboard)} className="btn btn-primary btn-lg rounded-pill px-5">
                <i className="bi bi-globe me-2"></i>Abrir Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DashboardIA
