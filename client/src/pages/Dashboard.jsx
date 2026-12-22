import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import Letter from '../components/Letter.jsx'
import api, { errorText } from '../utils/api.js'

const EXAMPLE = 'I run a two-person design studio. Writing to the owner of a new cafe to offer menu and packaging design. Ask for a 15-minute call.'

export default function Dashboard() {
  const [brief, setBrief] = useState('')
  const [history, setHistory] = useState([])
  const [active, setActive] = useState(null)
  const [busy, setBusy] = useState(false)
  const words = brief.trim() ? brief.trim().split(/\s+/).length : 0

  useEffect(() => {
    api.get('/ai/history')
      .then(({ data }) => setHistory(data))
      .catch((error) => toast.error(errorText(error)))
  }, [])

  const generate = async (event) => {
    event.preventDefault()
    setBusy(true)
    try {
      const { data } = await api.post('/ai/generate-email', { prompt: brief })
      setHistory((entries) => [data, ...entries])
      setActive(data)
    } catch (error) {
      toast.error(errorText(error))
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="split">
      <section>
        <form onSubmit={generate}>
          <label>Your brief
            <textarea rows="8" maxLength="12000" value={brief} onChange={(e) => setBrief(e.target.value)} placeholder="Who is it for, what do you offer, what should they do next?" />
          </label>
          <div className="row">
            <button type="button" className="link" onClick={() => setBrief(EXAMPLE)}>Try an example</button>
            <span className="muted">{words} / 2000 words</span>
          </div>
          <button className="button" disabled={busy || !words || words > 2000}>{busy ? 'Writing…' : 'Write it'}</button>
        </form>
        {history.length > 0 && <h3>Earlier drafts</h3>}
        <ul className="history">
          {history.map((entry) => (
            <li key={entry._id}>
              <button aria-pressed={active?._id === entry._id} onClick={() => setActive(entry)}>
                {entry.subject}
                <small>{new Date(entry.createdAt).toLocaleDateString()}</small>
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section aria-live="polite">
        {active ? <Letter key={active._id} email={active} /> : <div className="letter empty">Your draft will land here.</div>}
      </section>
    </main>
  )
}