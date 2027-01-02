import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

import './index.css'
import { routes } from './router.js'
import { appQueryClient } from '../hooks/use-app-query-client.js'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <QueryClientProvider client={appQueryClient}>
            <RouterProvider router={routes} />
            <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
    </StrictMode>,
)