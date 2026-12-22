import { Link } from 'react-router-dom'
import Letter from '../components/Letter.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const SAMPLE = {
  subject: 'Fewer no-shows at your clinic',
  emailBody: 'Hi Dr. Mehta,\n\nMissed appointments leave gaps that are hard to fill. We built a reminder tool that lets patients confirm or reschedule over WhatsApp in one tap.\n\nWould a 10-minute walkthrough next week be useful?',
  linkedInDM: 'Hi Dr. Mehta, we help clinics cut missed appointments with one-tap WhatsApp confirmations. Open to a short look?',
  followUpEmail: 'Hi Dr. Mehta, one more thought: when a patient reschedules early, your front desk can offer that slot to someone waiting. Happy to show you how.'
}

export default function LandingPage() {
  const { user } = useAuth()

  return (
    <main className="split landing">
      <section>
        <h1>Say it roughly.<br /><em>Send it well.</em></h1>
        <p>Describe who you’re writing to and what you offer. You get a subject line, an email, a LinkedIn note and a follow-up.</p>
        <Link to={user ? '/app' : '/signup'} className="button">{user ? 'Go to your desk' : 'Write your first one'}</Link>
      </section>
      <section>
        <p className="muted">A sample draft</p>
        <Letter email={SAMPLE} />
      </section>
    </main>
  )
}