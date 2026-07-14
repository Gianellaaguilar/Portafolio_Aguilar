import { openExternalLink } from '../utils/openLink.js'
import { LINKS } from '../data/links.js'

function Paper() {
  return (
    <section className="page-section py-5 bg-light">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 className="fw-bold">Paper de investigación</h2>
          <div className="divider mx-auto"></div>
        </div>
        <div className="row align-items-center g-5">
          <div className="col-lg-5" data-aos="fade-up" data-aos-delay="100">
            <div className="paper-cover text-center">
              <img
                src="/paper-cover.png"
                alt="Portada del paper"
                className="img-fluid rounded shadow"
                style={{ maxHeight: '500px' }}
                onError={(e) => { e.target.src = 'https://placehold.co/500x700/0d6efd/ffffff?text=Portada+del+Paper' }}
              />
            </div>
          </div>
          <div className="col-lg-7" data-aos="fade-up" data-aos-delay="100">
            <div className="glass-card p-5">
              <div className="d-flex align-items-center mb-3">
                <div className="icon-box me-3"><i className="bi bi-journal-text"></i></div>
                <h3 className="fw-bold mb-0">Análisis comparativo del rendimiento de Hadoop MapReduce y Apache Spark en el procesamiento de datos del mercado automotriz con visualización en Power BI</h3>
              </div>
              <p className="text-muted mb-4 lead">
                Este paper presenta un análisis experimental comparativo entre Hadoop MapReduce y Apache Spark al ejecutar agregaciones analíticas complejas sobre datos comerciales del mercado automotriz. Se desplegó una infraestructura distribuida con Docker y YARN, se procesaron datasets de ~200 MB y ~1 GB desde HDFS, y se visualizaron los resultados en dashboards de Power BI Desktop.
              </p>
              <ul className="list-unstyled text-muted mb-4">
                <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2"></i>Comparación de rendimiento Hadoop vs Spark</li>
                <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2"></i>Procesamiento de datos del mercado automotriz</li>
                <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2"></i>Visualización de resultados en Power BI</li>
              </ul>
              <button onClick={() => openExternalLink(LINKS.paperPdf)} className="btn btn-outline-primary btn-lg rounded-pill">
                <i className="bi bi-file-earmark-pdf-fill me-2"></i>Ver Paper (PDF)
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Paper
