import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import RootLayout from './RootLayout/RootLayout'
import Home from './Page/Home'
import TimeLine from './Page/TimeLine/TimeLine'
import Stats from './Page/Stats/Stats'

const router = createBrowserRouter([

  {
    path: '/',
    Component : RootLayout,
    children : [

      {
        index : true,
        Component : Home

      },
      {
        path : '/timeline',
        Component: TimeLine
      
      },
      {
        path : '/stats',
        Component: Stats
      }
    ]
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>

    <RouterProvider router={router}></RouterProvider>
  
  </StrictMode>,
)
