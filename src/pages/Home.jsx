import { Link } from 'react-router-dom'
import HeroEffects from '../components/HeroEffects.jsx'

function Home() {
  const technologies = [
    { name: 'Hadoop', icon: 'bi-hdd-stack' },
    { name: 'Spark', icon: 'bi-lightning-charge' },
    { name: 'Python', icon: 'bi-filetype-py' },
    { name: 'SQL', icon: 'bi-database' },
    { name: 'Power BI', icon: 'bi-pie-chart' },
    { name: 'Tableau', icon: 'bi-bar-chart' },
    { name: 'NoSQL', icon: 'bi-diagram-3' },
    { name: 'Cloud', icon: 'bi-cloud' },
    { name: 'Machine Learning', icon: 'bi-cpu' },
  ]

  const cards = [
    {
      icon: 'bi-database-fill',
      title: '¿Qué es Big Data?',
      text: 'Big Data hace referencia al conjunto de tecnologías, métodos y herramientas utilizadas para recopilar, almacenar, procesar y analizar grandes volúmenes de datos que, por su tamaño, velocidad de generación y diversidad, no pueden ser gestionados eficientemente mediante sistemas tradicionales.'
    },
    {
      icon: 'bi-lightbulb-fill',
      title: 'Importancia del Big Data',
      text: 'En la actualidad, el Big Data se ha convertido en un elemento fundamental para organizaciones de diversos sectores, ya que posibilita identificar patrones, tendencias y oportunidades a partir del análisis de grandes cantidades de información.'
    },
    {
      icon: 'bi-globe-americas',
      title: 'Aplicaciones del Big Data',
      text: 'El Big Data tiene aplicaciones en múltiples sectores como salud, finanzas, retail, manufactura y educación. Permite personalizar experiencias, predecir tendencias, detectar fraudes y optimizar recursos.'
    },
  ]

  return (
    <>
      <header className="hero d-flex align-items-center">
        <HeroEffects />
        <div className="overlay"></div>
        <div className="container position-relative z-1 text-center text-white">
          <span className="badge bg-white text-primary mb-3 px-3 py-2 rounded-pill animate-fade-in-down">
            <i className="bi bi-stars me-1"></i> Portafolio Académico 2026
          </span>
          <h1 className="display-4 fw-bold mb-3 animate-fade-in-down">Portafolio Académico de Big Data</h1>
          <p className="lead mb-4 mx-auto animate-fade-in-up" style={{ maxWidth: '800px' }}>
            Explorando el procesamiento, análisis y visualización de datos mediante herramientas modernas para apoyar la toma de decisiones.
          </p>
          <Link to="/sobre-mi" className="btn btn-primary btn-lg rounded-pill px-5 animate-fade-in-up">
            <i className="bi bi-rocket-takeoff me-2"></i>Explorar Portafolio
          </Link>
        </div>
      </header>

      <section id="content" className="py-5 bg-section">
        <div className="container">
          <div className="row g-4">
            {cards.map((card, index) => (
              <div className="col-lg-4" key={card.title} data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body p-4">
                    <div className="icon-box mb-3"><i className={`bi ${card.icon}`}></i></div>
                    <h3 className="h5 fw-bold">{card.title}</h3>
                    <p className="text-muted mb-0">{card.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="fw-bold">Tecnologías del ecosistema</h2>
            <div className="divider mx-auto"></div>
          </div>
          <div className="text-center">
            {technologies.map((tech, index) => (
              <span key={tech.name} className="tech-badge" data-aos="zoom-in" data-aos-delay={index * 50}>
                <i className={`bi ${tech.icon}`}></i>{tech.name}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
