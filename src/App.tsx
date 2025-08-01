
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import { routes } from './page/AllRoutes'
const App = () => {
  const router = createBrowserRouter(routes)
  return <RouterProvider router={router} />
}

export default App
