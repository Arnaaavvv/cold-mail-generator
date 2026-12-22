import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import toast from 'react-hot-toast'
import AuthForm from '../components/AuthForm.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import api, { errorText } from '../utils/api.js'

export default function VerifyOTP() {
  const { state } = useLocation()
  const { login } = useAuth()
  const [email, setEmail] = useState(state?.email ?? '')

  const fields = [
    { label: 'Email', name: 'email', type: 'email', value: email, onChange: (e) => setEmail(e.target.value) },
    { label: 'Six-digit code', name: 'otp', inputMode: 'numeric', pattern: '[0-9]{6}', maxLength: 6, autoComplete: 'one-time-code', className: 'code' }
  ]

  const verify = async (values) => {
    const { data } = await api.post('/auth/verify-otp', values)
    login(data.token, { email: values.email, username: state?.username })
  }

  const resend = async () => {
    if (!email) return toast.error('Enter your email first')
    try {
      const { data } = await api.post('/auth/resend-otp', { email })
      toast.success(data.message)
    } catch (error) {
      toast.error(errorText(error))
    }
  }

  return (
    <AuthForm title="Check your inbox" note="The code lasts 10 minutes." fields={fields} action="Verify" onSubmit={verify}>
      <button className="link" onClick={resend}>Send a new code</button>
    </AuthForm>
  )
}