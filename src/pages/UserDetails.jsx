import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { fetchUserById } from '../services/api'

export default function UserDetails() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUserById(id)
      .then((data) => setUser(data))
      .catch(() => setError('Unable to load user details.'))
      .finally(() => setLoading(false))
  }, [id])

  return (
    <div className="form-card">
      <h2>User details</h2>
      {loading && <p>Loading user details...</p>}
      {error && <div className="alert">{error}</div>}
      {user && (
        <div>
          <p>
            <strong>Name: </strong> {user.name}
          </p>
          <p>
            <strong>Email: </strong> {user.email}
          </p>
          <p>
            <strong>Phone: </strong> {user.phone}
          </p>
          <p>
            <strong>Company: </strong> {user.company?.name}
          </p>
          <p>
            <strong>Website: </strong> {user.website}
          </p>
          <p>
            <strong>City: </strong> {user.address?.city}
          </p>
        </div>
      )}
      <div style={{ marginTop: '20px' }}>
        <Link to="/users">Back to users list</Link>
      </div>
    </div>
  )
}
