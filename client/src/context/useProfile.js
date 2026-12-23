import { useEffect, useState } from 'react'
import api, { errorText } from '../utils/api.js'

export default function useProfile(user) {
  const [result, setResult] = useState({})

  useEffect(() => {
    if (!user) return
    const owner = user.email
    api.get('/profile')
      .then(({ data }) => setResult({ owner, profile: data.profile }))
      .catch((error) => setResult({ owner, error: errorText(error) }))
  }, [user])

  const current = result.owner === user?.email ? result : {}
  const setProfile = (profile) => setResult({ owner: user.email, profile })

  return { profile: current.profile, error: current.error, setProfile }
}