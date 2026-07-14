import { openExternalLink } from '../utils/openLink.js'
import { LINKS } from '../data/links.js'

function DashboardPowerBI() {
  const tags = ['Power BI', 'Data Modeling', 'DAX', 'Data Visualization']

  return (
    <section className="page-section py-5 bg-light">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 className="fw-bold">Dashboard Power BI</h2>
          <div className="divider mx-auto"></div>
          <p className="text-muted mt-3">Análisis de indicadores con Power BI Desktop</p>
        </div>

        <div className="row g-5 align-items-center">
          <div className="col-lg-8" data-aos="fade-up" data-aos-delay="100">
            <div className="dashboard-preview rounded-4 overflow-hidden shadow-lg">
              <img
                src="/dashboard-powerbi.png"
                alt="Dashboard Power BI"
                className="img-fluid w-100"
                onError={(e) => { e.target.src = 'https://placehold.co/1200x800/8b5cf6/ffffff?text=Dashboard+Power+BI' }}
              />
            </div>
          </div>

          <div className="col-lg-4" data-aos="fade-up" data-aos-delay="200">
            <div className="glass-card p-4 h-100">
              <div className="d-flex align-items-center mb-3">
                <div className="icon-box me-3" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)' }}>
                  <i className="bi bi-graph-up-arrow"></i>
                </div>
                <h3 className="fw-bold mb-0 h4">Dashboard de Análisis de Datos</h3>
              </div>
              <p className="text-muted">
                Dashboard desarrollado en Power BI Desktop para analizar indicadores y visualizar información mediante gráficos interactivos. Incluye modelado de datos, medidas DAX y reportes dinámicos.
              </p>
              <div className="mb-4">
                {tags.map((tag) => (
                  <span key={tag} className="tech-badge" style={{ fontSize: '0.75rem' }}>
                    {tag}
                  </span>
                ))}
              </div>
              <button onClick={() => openExternalLink(LINKS.powerBiDownload)} className="btn btn-primary btn-lg rounded-pill px-5">
                <i className="bi bi-download me-2"></i>Descargar .pbix
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DashboardPowerBI
