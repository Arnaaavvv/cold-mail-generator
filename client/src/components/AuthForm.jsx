import { useState } from 'react'
import toast from 'react-hot-toast'
import { errorText } from '../utils/api.js'

export default function AuthForm({ title, note, fields, action, onSubmit, children }) {
  const [busy, setBusy] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    setBusy(true)
    try {
      await onSubmit(Object.fromEntries(new FormData(event.target)))
    } catch (error) {
      toast.error(errorText(error))
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="auth">
      <h1>{title}</h1>
      <p className="muted">{note}</p>
      <form onSubmit={submit}>
        {fields.map(({ label, ...input }) => {
          const Field = input.rows ? 'textarea' : 'input'
          return <label key={input.name}>{label}<Field required {...input} /></label>
        })}
        <button className="button" disabled={busy}>{busy ? 'One moment…' : action}</button>
      </form>
      {children}
    </main>
  )
}