import { useState } from 'react'
import { openExternalLink } from '../utils/openLink.js'
import { LINKS } from '../data/links.js'

const achievements = [
  {
    title: 'Introducción a la compilación con Power BI',
    url: LINKS.achievements.powerBIIntro,
    image: '/logro-1.png',
    icon: 'bi-window-stack',
    description: 'Fundamentos para construir reportes interactivos en Power BI.',
    color: 'linear-gradient(135deg, #8b5cf6 0%, #d946ef 100%)',
  },
  {
    title: 'Obtener Datos en Power BI',
    url: LINKS.achievements.obtenerDatos,
    image: '/logro-2.png',
    icon: 'bi-cloud-download',
    description: 'Conexión e importación de datos desde diversas fuentes.',
    color: 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)',
  },
  {
    title: 'Limpiar, transformar y cargar datos en Power BI',
    url: LINKS.achievements.limpiarTransformarCargar,
    image: '/logro-3.png',
    icon: 'bi-funnel',
    description: 'Preparación y transformación de datos con Power Query.',
    color: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
  },
  {
    title: 'Elección de un marco de modelo de Power BI',
    url: LINKS.achievements.marcoModelo,
    image: '/logro-4.png',
    icon: 'bi-diagram-3',
    description: 'Selección del modelo de datos adecuado para cada escenario.',
    color: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
  },
  {
    title: 'Crear informes interactivos con Copilot para Power BI',
    url: LINKS.achievements.informesCopilot,
    image: '/logro-5.png',
    icon: 'bi-robot',
    description: 'Uso de Copilot para generar reportes inteligentes.',
    color: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
  },
  {
    title: 'Diseñar informes de Power BI',
    url: LINKS.achievements.disenarInformes,
    image: '/logro-6.png',
    icon: 'bi-palette',
    description: 'Diseño de reportes claros, atractivos y funcionales.',
    color: 'linear-gradient(135deg, #06b6d4 0%, #0ea5e9 100%)',
  },
  {
    title: 'Crear cálculos visuales en Power BI Desktop',
    url: LINKS.achievements.calculosVisuales,
    image: '/logro-7.png',
    icon: 'bi-calculator',
    description: 'Cálculos y medidas personalizadas con DAX.',
    color: 'linear-gradient(135deg, #84cc16 0%, #10b981 100%)',
  },
  {
    title: 'Optimizar un modelo para mejorar el rendimiento en Power BI',
    url: LINKS.achievements.optimizarModelo,
    image: '/logro-8.png',
    icon: 'bi-speedometer2',
    description: 'Optimización de modelos para reportes más rápidos.',
    color: 'linear-gradient(135deg, #f97316 0%, #ef4444 100%)',
  },
  {
    title: 'Mejorar los diseños de informes en Power BI para la experiencia de usuario',
    url: LINKS.achievements.mejorarDisenos,
    image: '/logro-9.png',
    icon: 'bi-magic',
    description: 'Diseño centrado en el usuario para una mejor experiencia.',
    color: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
  },
  {
    title: 'Realizar análisis en Power BI',
    url: LINKS.achievements.realizarAnalisis,
    image: '/logro-10.png',
    icon: 'bi-bar-chart-line',
    description: 'Análisis de datos e interpretación de indicadores clave.',
    color: 'linear-gradient(135deg, #14b8a6 0%, #0ea5e9 100%)',
  },
  {
    title: 'Proteger el acceso a los datos en Power BI',
    url: LINKS.achievements.protegerDatos,
    image: '/logro-11.png',
    icon: 'bi-shield-lock',
    description: 'Seguridad y control de acceso a los datos en Power BI.',
    color: 'linear-gradient(135deg, #ef4444 0%, #f43f5e 100%)',
  },
  {
    title: 'Administrar espacios de trabajo en el servicio Power BI',
    url: LINKS.achievements.administrarEspacios,
    image: '/logro-12.png',
    icon: 'bi-folder2-open',
    description: 'Gestión de espacios de trabajo y colaboración en equipo.',
    color: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
  },
  {
    title: 'Administrar modelos semánticos en Power BI',
    url: LINKS.achievements.modelosSemanticos,
    image: '/logro-13.png',
    icon: 'bi-database-gear',
    description: 'Administración y mantenimiento de modelos semánticos.',
    color: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)',
  },
  {
    title: 'Crear paneles en Power BI',
    url: LINKS.achievements.crearPaneles,
    image: '/logro-14.png',
    icon: 'bi-grid-1x2',
    description: 'Creación de paneles con visualizaciones destacadas.',
    color: 'linear-gradient(135deg, #f59e0b 0%, #eab308 100%)',
  },
  {
    title: 'Configurar un modelo semántico',
    url: LINKS.achievements.configurarModeloSemantico,
    image: '/logro-15.png',
    icon: 'bi-gear-wide-connected',
    description: 'Configuración de modelos semánticos para el análisis.',
    color: 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)',
  },
]

function Achievements() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="page-section py-5">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 className="fw-bold">Logros Microsoft Learn</h2>
          <div className="divider mx-auto"></div>
          <p className="text-muted mt-3">{achievements.length} certificaciones completadas en la plataforma de Microsoft</p>
        </div>

        <div className="row g-4 justify-content-center">
          {achievements.map((item, index) => (
            <div className="col-md-6 col-lg-3" key={item.title} data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="card h-100 border-0 shadow-sm achievement-card p-3" style={{ borderRadius: '1.25rem' }}>
                <div className="card-body text-center">
                  <div
                    className="d-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: '50%',
                      background: item.color,
                      color: '#fff',
                      fontSize: '1.75rem',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                    }}
                  >
                    <i className={`bi ${item.icon}`}></i>
                  </div>
                  <h4 className="h5 fw-bold mb-2">{item.title}</h4>
                  <p className="text-muted small mb-3">{item.description}</p>
                  <button onClick={() => setSelected(item)} className="btn btn-primary btn-sm rounded-pill px-4">
                    <i className="bi bi-award me-1"></i>Ver insignia
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
            style={{ background: 'rgba(15, 10, 40, 0.75)', zIndex: 1050, backdropFilter: 'blur(4px)' }}
            onClick={() => setSelected(null)}
          >
            <div
              className="rounded-4 shadow-lg p-4 text-center mx-3"
              style={{ maxWidth: '760px', width: '100%', backgroundColor: 'var(--card-bg)', color: 'var(--body-color)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="d-flex justify-content-end">
                <button className="btn btn-sm btn-light rounded-circle" onClick={() => setSelected(null)}>
                  <i className="bi bi-x-lg"></i>
                </button>
              </div>
              <img
                src={selected.image}
                alt={selected.title}
                className="img-fluid mb-3"
                style={{ maxHeight: '480px' }}
              />
              <h4 className="h5 fw-bold mb-2">{selected.title}</h4>
              <p className="text-muted small mb-3">{selected.description}</p>
              <button onClick={() => openExternalLink(selected.url)} className="btn btn-primary rounded-pill px-4">
                <i className="bi bi-box-arrow-up-right me-2"></i>Ver en Microsoft Learn
              </button>
            </div>
          </div>
        )}

        <div className="text-center mt-5" data-aos="fade-up">
          <div className="glass-card p-4 d-inline-block">
            <p className="text-muted mb-3">¿Quieres ver todos mis logros y certificaciones?</p>
            <button onClick={() => openExternalLink(LINKS.microsoftProfile)} className="btn btn-dark btn-lg rounded-pill px-5">
              <i className="bi bi-microsoft me-2"></i>Ver perfil de Microsoft Learn
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Achievements
