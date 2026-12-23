import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'
import useProfile from './context/useProfile.js'
import Header from './components/Header.jsx'
import LandingPage from './pages/LandingPage.jsx'
import SignUp from './pages/SignUp.jsx'
import Login from './pages/Login.jsx'
import VerifyOTP from './pages/VerifyOTP.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Profile from './pages/Profile.jsx'

export default function App() {
  const { user } = useAuth()
  const { profile, error, setProfile } = useProfile(user)
  const guest = (page) => (user ? <Navigate to="/app" replace /> : page)

  const member = (page) => {
    if (!user) return <Navigate to="/login" replace />
    if (error) return <p className="auth">{error} Reload to try again.</p>
    if (profile === undefined) return <p className="auth muted">Loading…</p>
    return page
  }

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={guest(<SignUp />)} />
        <Route path="/login" element={guest(<Login />)} />
        <Route path="/verify" element={guest(<VerifyOTP />)} />
        <Route path="/app" element={member(profile ? <Dashboard /> : <Navigate to="/profile" replace />)} />
        <Route path="/profile" element={member(<Profile profile={profile} onSaved={setProfile} />)} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}