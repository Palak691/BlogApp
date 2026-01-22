import React from 'react'
import './options.css'
import { useLocation, useNavigate } from 'react-router-dom'

export const Options = () => {
  const nav = useNavigate();
  const location = useLocation();

  const blogId = location.state?.blogId//safe access
  return (
    <div className="options-container">
        <a href="/showblogs" className="option-link">
          See All Blogs <i className="fa-brands fa-blogger-b"></i>
        </a>
        <button  onClick={()=>nav(`/viewOne/${blogId}`)} className="option-link">
        View your blog <i className="fa-solid fa-house"></i></button>
    </div>
  )
}
