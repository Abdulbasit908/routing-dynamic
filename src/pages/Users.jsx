import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchUsers } from '../services/api'

export default function Users() {
  const [users, setUsers] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUsers()
      .then((data) => setUsers(data))
      .catch(() => setError('Unable to load user list.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="card">
      <h2>Users</h2>
      <p>Click any user to view dynamic routing and API details.</p>
      {loading && <p>Loading users...</p>}
      {error && <div className="alert">{error}</div>}
      <div className="user-list">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <Link to={`/users/${user.id}`}>View details</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
