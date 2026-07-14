function HeroEffects() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 10,
  }))

  const floatingIcons = [
    { icon: 'bi-hdd-stack', top: '20%', left: '8%', delay: '0s' },
    { icon: 'bi-lightning-charge', top: '70%', left: '12%', delay: '1s' },
    { icon: 'bi-filetype-py', top: '30%', left: '88%', delay: '2s' },
    { icon: 'bi-database', top: '75%', left: '85%', delay: '1.5s' },
    { icon: 'bi-pie-chart', top: '50%', left: '5%', delay: '0.5s' },
    { icon: 'bi-cloud', top: '15%', left: '75%', delay: '2.5s' },
    { icon: 'bi-cpu', top: '60%', left: '92%', delay: '3s' },
  ]

  return (
    <>
      <div className="particles-container">
        {particles.map((p) => (
          <span
            key={p.id}
            className="particle"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          ></span>
        ))}
      </div>
      <div className="floating-icons-container">
        {floatingIcons.map((item, index) => (
          <div
            key={index}
            className="floating-icon"
            style={{
              top: item.top,
              left: item.left,
              animationDelay: item.delay,
            }}
          >
            <i className={`bi ${item.icon}`}></i>
          </div>
        ))}
      </div>
    </>
  )
}

export default HeroEffects
