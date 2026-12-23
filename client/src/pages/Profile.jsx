import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import AuthForm from '../components/AuthForm.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import api from '../utils/api.js'

const FIELDS = [
  { label: 'Full name', name: 'fullName', maxLength: 80, autoComplete: 'name' },
  { label: 'Current role', name: 'role', maxLength: 100, placeholder: 'CS student, freelance designer…' },
  { label: 'Skills', name: 'skills', maxLength: 500, rows: 3, placeholder: 'React, Node.js, brand design…' },
  { label: 'Background (optional)', name: 'about', maxLength: 1000, rows: 4, required: false, placeholder: 'Projects, experience, results you can point to' },
  { label: 'Portfolio link (optional)', name: 'portfolio', maxLength: 200, type: 'url', required: false }
]

export default function Profile({ profile, onSaved }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const saved = profile ?? { fullName: user.username }
  const fields = FIELDS.map((field) => ({ ...field, defaultValue: saved[field.name] }))

  const save = async (values) => {
    const { data } = await api.put('/profile', values)
    onSaved(data.profile)
    toast.success('Profile saved')
    navigate('/app')
  }

  return (
    <AuthForm
      title={profile ? 'Your profile' : 'First, about you'}
      note="Your drafts will be signed and shaped with these details."
      fields={fields}
      action="Save profile"
      onSubmit={save}
    />
  )
}