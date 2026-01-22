import React from 'react'
import { Layout } from '../Components/Layout'
import { Home } from '../Components/Home'
import { Products } from '../Components/Products'
import { Features } from '../Components/Features'
import { Resources } from '../Components/Resources'
import { Prices } from '../Components/Prices'
import { Sign } from '../Components/Sign'
import { Login } from '../Components/Login'
import { Allcontact } from '../Components/Allcontact'
import { Showblogs } from '../Components/blogs/Showblogs'
import { Options } from '../Components/Options'
import { createBrowserRouter } from 'react-router-dom'
import { Blog } from '../Components/blogs/Blog'
import { ViewOne } from '../Components/blogs/ViewOne'



export const route = createBrowserRouter([
  {
    path: '/',
    element:
    
        <Layout/>
,
    children: [
      {
        index: true,
        element: <Home />
      },

      {
        path: 'products',
        element: 
          <Products />
        
      },
      {
        path: 'features',
        element:
          
            <Features />
          
      },
      {
        path: "resources",
        element: 
          <Resources />
        
      },
      {
        path: "prices",
        element:
          
            <Prices />
          
      },
      {path  :  'signup',
        element : 
        
          <Sign/>
      
      },
      {
        path : 'login',
        element : 
        
          <Login/>
      
      },
      {
        path : 'all',
        element: 
        
          <Allcontact/>
        
      },
     { path : 'blog',
      element :
      
        <Blog/>
      
     },
     {
      path : 'showblogs',
      element :
      <Showblogs/>
     },
     {
      path : 'options',
      element : 
      <Options/>
     },{
      path : 'edit/:id',
      element : 
      <Blog/>
     },{
      path : 'viewOne/:id',
      element : 
      <ViewOne/>
     }
     
    ]
  },
  

])
  

