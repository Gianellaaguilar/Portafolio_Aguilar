import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Paper from './pages/Paper.jsx'
import DashboardIA from './pages/DashboardIA.jsx'
import DashboardPowerBI from './pages/DashboardPowerBI.jsx'
import Achievements from './pages/Achievements.jsx'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre-mi" element={<About />} />
        <Route path="/paper" element={<Paper />} />
        <Route path="/dashboard-ia" element={<DashboardIA />} />
        <Route path="/dashboard-powerbi" element={<DashboardPowerBI />} />
        <Route path="/logros" element={<Achievements />} />
      </Routes>
    </Layout>
  )
}

export default App
