import React, { useState } from 'react'
// import {video} from '../assets/Public/lohp-editor-video-500kbps.mp4';
import video from '../assets/Public/lohp-editor-video-500kbps.mp4';
import './Home.css'
import { useNavigate } from 'react-router-dom';

export const Home = () => {
  const navg = useNavigate();
  const [user, setUser] = useState(localStorage.getItem('fullName') || null)
  function createblog(){
    if(user){
      navg('blog')

    }else{
      alert('Login to create your first blog.');
      navg('/login')
      
    }
    
  }

  return (
     <div className='home'>
    <div className='content'>
      <p className='header'>Blog with the best</p>
      <p className = 'headertwo'>More bloggers and independent creators choose blogHub than
        any other blogging tool. Tap into intuitive, flexible <br /> tools that
          put writers, bloggers, and creators first.</p>
      
      <button onClick={createblog} className='buttons'>Start a blog</button>
      
      <p className='headerthree'>Get your free account now—just an email needed.</p>
     </div>
     <div className='video'>
      <div>
      <video
        src={video}
        autoPlay
        loop
        muted
        style={{ width: "70%", borderRadius: "10px", alignItems : "center", border : "14px solid grey"  }}
      />
      </div>
      </div>
    </div>

  )
}
