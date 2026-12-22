import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'
import Header from './components/Header.jsx'
import LandingPage from './pages/LandingPage.jsx'
import SignUp from './pages/SignUp.jsx'
import Login from './pages/Login.jsx'
import VerifyOTP from './pages/VerifyOTP.jsx'
import Dashboard from './pages/Dashboard.jsx'

export default function App() {
  const { user } = useAuth()
  const guest = (page) => (user ? <Navigate to="/app" replace /> : page)

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={guest(<SignUp />)} />
        <Route path="/login" element={guest(<Login />)} />
        <Route path="/verify" element={guest(<VerifyOTP />)} />
        <Route path="/app" element={user ? <Dashboard /> : <Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}