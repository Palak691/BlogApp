import React from 'react'
import { Navlink } from './Navlink'
import { Outlet } from 'react-router-dom'

export const Layout = () => {
  return (
    <div>
        <Navlink/>
        <Outlet/>
    </div>
  )
}
