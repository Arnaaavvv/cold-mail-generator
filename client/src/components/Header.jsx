import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="header">
      <Link to="/" className="brand">Postmark</Link>
      <nav>
        {user ? (
          <>
            <Link to="/app">Desk</Link>
            <Link to="/profile">Profile</Link>
            <button className="button small" onClick={logout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login" className="button small">Log in</Link>
            <Link to="/signup" className="button small">Sign up</Link>
          </>
        )}
      </nav>
    </header>
  )
}