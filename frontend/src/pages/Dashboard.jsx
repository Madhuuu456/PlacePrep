import { useEffect, useState } from 'react'
import api from '../api/client'

const parts = [['Aptitude', 30], ['Coding', 30], ['Technical knowledge', 25], ['Mock tests', 15]]

export default function Dashboard() {
  const [status, setStatus] = useState('Checking the server…')

  useEffect(() => {
    api.get('/health')
      .then(() => setStatus('Server connected'))
      .catch(() => setStatus('Cannot reach the server. Start the backend on port 8080.'))
  }, [])

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold">Placement readiness</h1>
      <p role="status" className="text-muted mt-1">{status}</p>
      <ul className="bg-panel divide-line mt-6 divide-y rounded-xl px-5">
        {parts.map(([name, weight]) => (
          <li key={name} className="flex justify-between gap-4 py-4">
            <span>{name} <span className="text-muted">({weight}%)</span></span>
            <span className="text-accent">Not attempted</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
