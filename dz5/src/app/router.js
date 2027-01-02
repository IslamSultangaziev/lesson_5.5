import { createBrowserRouter, redirect } from 'react-router-dom'

import { AppLayout } from '../components/Layout/Layout.jsx'
import { ProtectedCart, ProtectedFavorites, ProtectedOrders } from '../components/ProtectedRoute/ProtectedWrappers.jsx'
import { Catalog } from '../pages/catalog'
import { Auth } from '../pages/auth'
import { NotFound } from '../pages/not-found'
import { routeConfig } from '../config/route-config.js'

export const routes = createBrowserRouter([
    {
        Component: AppLayout,
        children: [
            { index: true, loader: () => redirect(routeConfig.catalog) },
            { path: routeConfig.catalog, Component: Catalog },
            { path: routeConfig.cart, Component: ProtectedCart },
            { path: routeConfig.favorites, Component: ProtectedFavorites },
            { path: routeConfig.orders, Component: ProtectedOrders },
            { path: routeConfig.auth, Component: Auth },
            { path: '*', Component: NotFound },
        ],
    },
])