import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="form-card">
      <h2>Page not found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Go back home</Link>
    </div>
  )
}
