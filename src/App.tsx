import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom'

// Store imports
import { useThemeStore } from './store'

// Component imports
import Layout from './components/Layout'
import Analytics from './pages/Analytics'
import AuthPage from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Marketplace from './pages/Marketplace'
import Settings from './pages/Settings'
import WorkflowEditor from './pages/WorkflowEditor'

// Import the new CSS
import './styles.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes
    },
  },
})

function AppContent() {
  const { theme } = useThemeStore()

  useEffect(() => {
    const root = document.documentElement

    if (theme.mode === 'dark') {
      root.classList.add('dark')
    } else if (theme.mode === 'light') {
      root.classList.remove('dark')
    } else {
      // system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      if (prefersDark) {
        root.classList.add('dark')
      } else {
        root.classList.remove('dark')
      }
    }
  }, [theme.mode])

  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/" element={<Layout />}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="marketplace" element={<Marketplace />} />
              <Route path="workflows" element={<WorkflowEditor />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="settings" element={<Settings />} />
            </Route>
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AnimatePresence>

        <Toaster
          position="bottom-right"
          toastOptions={{
            className: 'bg-background border-border text-foreground',
            duration: 4000,
          }}
        />
      </div>
    </Router>
  )
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}
