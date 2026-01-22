import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import './Navlink.css'
import { Products } from './Products';

export const Navlink = () => {
  const nav = useNavigate()
  const [user, setUser] = useState(localStorage.getItem('fullName') || null)

  // const [showProducts, setShowProducts] = useState(false);
  async function signOut() {
    localStorage.removeItem('fullName');
    setUser(null);
    alert(` You have signed out.`);
    nav('/')

  }

  return (
    <div className='blog'>
      <div className='blogs'>
        <div className='img'>
          <NavLink to={'/'} className='logo'>
            <span>
              <h2><i className="fa-brands fa-blogger"></i>BlogHub.com</h2>
            </span>
          </NavLink>

          <div style={{display : "flex" ,
            justifyContent : "center",
            alignContent : "center"
          }}>
        {user?<NavLink className='show' to={'showblogs'}>See All Blogs </NavLink>:null}
        </div>
        </div >
        <div className='links'>
          {/* <NavLink to={'products'} >Product<i className="fa-solid fa-circle-chevron-down"></i></NavLink> */}
          {/* <NavLink to={'features'}>Features<i className="fa-solid fa-circle-chevron-down"></i></NavLink> */}
          {/* <NavLink to={'resources'}>Resources<i className="fa-solid fa-caret-down"></i></NavLink>} */}

          {/* <NavLink to={'prices'}>Plan & Planning<i className="fa-solid fa-caret-down"></i> </NavLink> */}
          

       </div>
      </div>
      <div className='sidebar'>
        {user ? <p style={{ color: "white" }}>WELCOME,  {user}! </p> :
          <NavLink className='log' to={'login'}>Log in </NavLink>}

        {user && <button style={{
          padding: "6px", border: "1px solid white", backgroundColor: 'black',
          color: "white"
        }} className='out' aria-label="Sign Out" onClick={() => signOut()}>SIGN-OUT</button>}


      </div>
    </div>
  )
}
