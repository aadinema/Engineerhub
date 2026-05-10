import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import ProtectedRoute from '../components/auth/ProtectedRoute'
import Auth from '../pages/Auth/Auth'
import About from '../pages/About/About'
import Contact from '../pages/Contact/Contact'
import ContentDashboard from '../pages/Dashboard/ContentDashboard'
import LeadsDashboard from '../pages/Dashboard/LeadsDashboard'
import ObservabilityDashboard from '../pages/Dashboard/ObservabilityDashboard'
import Home from '../pages/Home/Home'
import SolutionDetail from '../pages/Solutions/SolutionDetail'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
      { path: 'auth', element: <Auth /> },
      { path: 'solutions/:slug', element: <SolutionDetail /> },
      {
        path: 'dashboard/leads',
        element: (
          <ProtectedRoute roles={['admin', 'manager']}>
            <LeadsDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: 'dashboard/content',
        element: (
          <ProtectedRoute roles={['admin']}>
            <ContentDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: 'dashboard/observability',
        element: (
          <ProtectedRoute roles={['admin', 'manager']}>
            <ObservabilityDashboard />
          </ProtectedRoute>
        ),
      },
    ],
  },
])

export default router
