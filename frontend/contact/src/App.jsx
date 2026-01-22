import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { route } from './routes/route'
import { RouterProvider } from 'react-router-dom'


function App() {

  return (
    <>
      <div>
        <RouterProvider router={route} />
      </div>
    </>
  )
}

export default App
