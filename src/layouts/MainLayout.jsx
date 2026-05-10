import { Outlet, useLocation } from 'react-router-dom'
import Header from '../components/header'
import Footer from '../components/footer'

const MainLayout = () => {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <div key={location.pathname} className="flex-grow bt-fade-up">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default MainLayout
