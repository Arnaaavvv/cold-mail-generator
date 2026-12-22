import { useState } from 'react'
import toast from 'react-hot-toast'

const PARTS = { emailBody: 'Email', linkedInDM: 'LinkedIn', followUpEmail: 'Follow-up' }

export default function Letter({ email }) {
  const [part, setPart] = useState('emailBody')
  const copy = () => {
    const text = part === 'emailBody' ? `Subject: ${email.subject}\n\n${email.emailBody}` : email[part]
    navigator.clipboard.writeText(text).then(() => toast.success('Copied'), () => toast.error('Copy failed'))
  }

  return (
    <article className="letter">
      <div className="tabs">
        {Object.entries(PARTS).map(([key, label]) => (
          <button key={key} aria-pressed={part === key} onClick={() => setPart(key)}>{label}</button>
        ))}
        <button className="link copy" onClick={copy}>Copy</button>
      </div>
      {part === 'emailBody' && <h2>{email.subject}</h2>}
      <p>{email[part]}</p>
    </article>
  )
}