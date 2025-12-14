import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { router } from './routeTree.gen'
import './globals.css'
import { createHashHistory } from '@tanstack/react-router'

// Change from createBrowserHistory to createHashHistory
const hashHistory = createHashHistory()

const queryClient = new QueryClient()

const router = createRouter({
  routeTree,
  history: hashHistory, // Use hash routing for GitHub Pages compatibility
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>,
)
