import { Link, useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import api from '../utils/api.js'

const FIELDS = [
  { label: 'Email', name: 'email', type: 'email', autoComplete: 'email' },
  { label: 'Password', name: 'password', type: 'password', autoComplete: 'current-password' }
]

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const submit = async (values) => {
    try {
      const { data } = await api.post('/auth/login', values)
      login(data.token, data.user)
    } catch (error) {
      if (!error.response?.data?.message?.startsWith('Please verify')) throw error
      navigate('/verify', { state: { email: values.email } })
    }
  }

  return (
    <AuthForm title="Welcome back" note="Your past drafts are where you left them." fields={FIELDS} action="Log in" onSubmit={submit}>
      <p>New here? <Link to="/signup">Sign up</Link></p>
    </AuthForm>
  )
}