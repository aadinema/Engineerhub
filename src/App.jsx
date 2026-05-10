import { useEffect, useState } from 'react'
import { RouterProvider } from 'react-router-dom'
import Loader from './components/Loader'
import router from './router'

const App = () => {
  const [isBooting, setIsBooting] = useState(true)

  useEffect(() => {
    const timeoutId = setTimeout(() => setIsBooting(false), 900)
    return () => clearTimeout(timeoutId)
  }, [])

  if (isBooting) {
    return <Loader fullScreen />
  }

  return <RouterProvider router={router} />
}

export default App