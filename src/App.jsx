import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import PublicPage from './pages/PublicPage'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Users from './pages/Users'
import UserDetails from './pages/UserDetails'
import NotFound from './pages/NotFound'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-shell">
          <header>
            <h1>React Router + Auth Demo</h1>
            <nav>
              <Link to="/">Home</Link>
              <Link to="/public">Public</Link>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/users">Users</Link>
              <Link to="/login">Login</Link>
            </nav>
          </header>

          <main>
            <Routes>
              <Route path="/" element={<PublicPage />} />
              <Route path="/public" element={<PublicPage />} />
              <Route path="/login" element={<Login />} />

              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/users" element={<ProtectedRoute><Users /></ProtectedRoute>} />
              <Route path="/users/:id" element={<ProtectedRoute><UserDetails /></ProtectedRoute>} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}
