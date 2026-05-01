import { useAuth } from '../contexts/AuthContext'

export default function Dashboard() {
  const { user, logout } = useAuth()

  return (
    <div className="form-card">
      <h2>Dashboard</h2>
      <p>This is a protected page that requires sign in.</p>
      <div className="summary">
        <p>
          Signed in as <strong>{user.name}</strong> ({user.email})
        </p>
        <p>Your session is active. Visit the Users page to browse dynamic data.
        </p>
      </div>
      <button onClick={logout}>Sign out</button>
    </div>
  )
}