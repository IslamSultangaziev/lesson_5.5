import { Navigate } from 'react-router-dom'
import { useSession } from '../../hooks/use-session'

export function ProtectedRoute({ children }) {
    const isAuthenticate = useSession((state) => state.isAuthenticate)

    if (!isAuthenticate) {
        return <Navigate to="/auth" replace />
    }

    return children
}