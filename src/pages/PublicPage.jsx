import { useAuth } from '../contexts/AuthContext'

export default function PublicPage() {
  const { user } = useAuth()
  return (
    <div className="form-card">
      <h2>Public Home Page</h2>
      <p>This page is visible to everyone. Use login to access protected routes.</p>
      {user ? (
        <div className="summary">
          <strong>Logged in as:</strong> {user.name} ({user.email})
        </div>
      ) : (
        <div className="summary">
          You are not signed in. The protected pages will ask for login.
        </div>
      )}
    </div>
  )
}
