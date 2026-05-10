import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'

const ProtectedRoute = ({ roles = [], children }) => {
  const { isAuthenticated, session } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />
  }

  if (roles.length > 0 && !roles.includes(session?.user?.role)) {
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedRoute
