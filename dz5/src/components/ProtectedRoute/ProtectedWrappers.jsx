import { ProtectedRoute } from './ProtectedRoute'
import { Cart } from '../../pages/cart'
import { Favorites } from '../../pages/favorites'
import { Orders } from '../../pages/orders'

export function ProtectedCart() {
    return (
        <ProtectedRoute>
            <Cart />
        </ProtectedRoute>
    )
}

export function ProtectedFavorites() {
    return (
        <ProtectedRoute>
            <Favorites />
        </ProtectedRoute>
    )
}

export function ProtectedOrders() {
    return (
        <ProtectedRoute>
            <Orders />
        </ProtectedRoute>
    )
}