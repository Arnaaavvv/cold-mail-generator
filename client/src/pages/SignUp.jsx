import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import AuthForm from '../components/AuthForm.jsx'
import api from '../utils/api.js'

const FIELDS = [
  { label: 'Name', name: 'username', autoComplete: 'name' },
  { label: 'Email', name: 'email', type: 'email', autoComplete: 'email' },
  { label: 'Password', name: 'password', type: 'password', minLength: 6, autoComplete: 'new-password' }
]

export default function SignUp() {
  const navigate = useNavigate()
  const register = async (values) => {
    const { data } = await api.post('/auth/register', values)
    if (!data.emailSent) toast.error(data.message)
    navigate('/verify', { state: data.user })
  }

  return (
    <AuthForm title="Open your desk" note="We’ll email you a six-digit code." fields={FIELDS} action="Sign up" onSubmit={register}>
      <p>Already signed up? <Link to="/login">Log in</Link> or <Link to="/verify">enter your code</Link>.</p>
    </AuthForm>
  )
}