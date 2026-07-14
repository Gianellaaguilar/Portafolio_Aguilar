function About() {
  const info = [
    { icon: 'bi-person-fill', label: 'Nombre completo', value: 'Gianella Milagros Aguilar Alvarez' },
    { icon: 'bi-mortarboard-fill', label: 'Carrera', value: 'Ingeniería de Sistemas' },
    { icon: 'bi-building', label: 'Universidad', value: 'Universidad Nacional de Cañete' },
    { icon: 'bi-calendar-event-fill', label: 'Ciclo', value: 'VII Ciclo' },
    { icon: 'bi-people-fill', label: 'Sección', value: 'B2' },
    { icon: 'bi-clock-fill', label: 'Turno', value: 'Tarde' },
    { icon: 'bi-envelope-fill', label: 'Correo', value: '2301010006@undc.edu.pe' },
  ]

  return (
    <section className="page-section py-5 bg-light">
      <div className="container">
        <div className="section-header">
          <h2 className="fw-bold">Sobre mí</h2>
          <div className="divider mx-auto"></div>
        </div>
        <div className="row align-items-center g-5 justify-content-center">
          <div className="col-lg-4 text-center" data-aos="fade-up">
            <img
              src="https://placehold.co/400x400/8b5cf6/ffffff?text=GA"
              alt="Gianella Aguilar"
              className="profile-img mb-4"
            />
            <p className="text-muted">Estudiante de Ingeniería de Sistemas</p>
          </div>
          <div className="col-lg-8" data-aos="fade-up" data-aos-delay="100">
            <div className="glass-card p-4">
              <div className="row g-3">
                {info.map((item) => (
                  <div className="col-md-6" key={item.label}>
                    <div className="info-item">
                      <i className={`bi ${item.icon}`}></i>
                      <div>
                        <span className="d-block text-muted text-uppercase small">{item.label}</span>
                        <span className="fw-semibold">{item.value}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
