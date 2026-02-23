// PublicRoute.jsx
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

const PublicRoute = ({ children }) => {
    const user = useSelector((state) => state.auth.user);

    // Agar user logged in hai, toh use Task page pe bhej do wapas
    return user ? <Navigate to="/task" replace /> : children;
}

export default PublicRoute;