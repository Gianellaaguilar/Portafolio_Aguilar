import { NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext.jsx'



function Navbar() {
  const { theme, toggleTheme } = useTheme()

  const navItems = [
    { to: '/', label: 'Inicio', icon: 'bi-house-door' },
    { to: '/sobre-mi', label: 'Sobre mí', icon: 'bi-person' },
    { to: '/paper', label: 'Paper', icon: 'bi-file-earmark-text' },
    { to: '/dashboard-ia', label: 'Dashboard IA', icon: 'bi-robot' },
    { to: '/dashboard-powerbi', label: 'Dashboard Power BI', icon: 'bi-graph-up' },
    { to: '/logros', label: 'Logros', icon: 'bi-trophy' },
  ]



  return (

    <nav id="mainNav" className="navbar navbar-expand-lg navbar-dark fixed-top">

      <div className="container">

        <NavLink className="navbar-brand fw-bold" to="/">

          <i className="bi bi-bar-chart-line-fill me-2"></i>Big Data

        </NavLink>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">

          <span className="navbar-toggler-icon"></span>

        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav ms-auto">

            {navItems.map((item) => (

              <li className="nav-item" key={item.to}>

                <NavLink className="nav-link" to={item.to}>
                  <i className={`bi ${item.icon} me-1`}></i>{item.label}
                </NavLink>

              </li>

            ))}

            <li className="nav-item">
              <button className="btn btn-link nav-link" onClick={toggleTheme} aria-label="Cambiar tema">
                <i className={`bi ${theme === 'dark' ? 'bi-moon-fill' : 'bi-sun-fill'} me-1`}></i>
                {theme === 'dark' ? 'Oscuro' : 'Claro'}
              </button>
            </li>

          </ul>

        </div>

      </div>

    </nav>

  )

}



export default Navbar

