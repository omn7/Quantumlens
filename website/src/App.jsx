import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Docs from './pages/Docs'
import Setup from './pages/Setup'
import Community from './pages/Community'
import SettingsTokens from './pages/SettingsTokens'
import Login from './pages/Login'

export default function App() {
  const location = useLocation()
  const isDashboard = location.pathname === '/dashboard' || location.pathname.startsWith('/report/')

  return (
    <>
      {!isDashboard && <Navbar />}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/report/:scanId" element={<Dashboard />} />
        <Route path="/settings/tokens" element={<SettingsTokens />} />
        <Route path="/login" element={<Login />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/setup" element={<Setup />} />
        <Route path="/community" element={<Community />} />
      </Routes>
      {!isDashboard && <Footer />}
    </>
  )
}
