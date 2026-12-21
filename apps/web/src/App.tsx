import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import { LoginPage } from './pages/LoginPage'

const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/login" replace /> },
  { path: '/login', element: <LoginPage /> },
])

export function App() {
  return <RouterProvider router={router} />
}
