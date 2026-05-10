import { Outlet, useLocation } from 'react-router-dom'
import Header from '../components/header'

const MainLayout = () => {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div key={location.pathname} className="bt-fade-up">
        <Outlet />
      </div>
    </div>
  )
}

export default MainLayout
