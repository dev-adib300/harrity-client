import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom'
import Main from './Layout/Main.jsx'
import Home from './Layout/Pages/Home/Home/Home.jsx'
import Appointment from './Layout/Pages/Appointment/Appointment.jsx'
import About from './Layout/Pages/About/About.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Main></Main>,
    children: [
      {
        path: '/',
        element: <Home></Home>
      },
      {
        path: '/about',
        element: <About></About>
      },
      {
        path: '/appointment',
        element: <Appointment></Appointment>
      }
    ]
            }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
