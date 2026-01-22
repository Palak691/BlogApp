import React, { useState } from 'react'
import './Login.css'
import { Navigate, useNavigate } from 'react-router-dom';

export const Login = () => {
    const nav = useNavigate();
    const [logstate, setLogstate] = useState({
        email : "",
        password : ""
     });
    
     const onSubmit = async (evt)=>{
         evt.preventDefault();
         console.log(logstate);
         try{

           const res = await fetch('http://localhost:8080/login',{
            method : "POST",
            headers :  {'Content-Type':'application/json'},
            body : JSON.stringify(logstate)
           })
          const data = await res.json();
          console.log(data);
          alert(data.msg)
          if(res.status === 200){
            //Save token in localStorage
            localStorage.setItem('token', data.token)
            localStorage.setItem('fullName', data.fullName)

            nav('/');
            window.location.reload();
          }
         }catch(err){
          console.log(err)
          alert('Invalid Credentials!');
         }
         
         
    }
    
    function inputHandler(evt){
        setLogstate({...logstate , [evt.target.name] : evt.target.value});
    
     }

   
  return (
    <div className='login'>
        <h2>Log in to blogHub.com</h2>
        <p>Just a little reminder that by continuing with any of the options below
            , you agree to our <a href="">Terms of Service</a> and 
            <a href=""> Privacy Policy</a>.</p>
        <br /><br />
        <form action="" onSubmit={onSubmit}>
            <input type="email"  placeholder='enter email' onChange={inputHandler}
            value={logstate.email} name='email'/>
              <br /><br />
            <input type="password"  placeholder='enter password' onChange={inputHandler}
            value={logstate.password} name='password'/>
            <br /><br />
            <button className='button'>Continue</button>
        </form>
        <br /><br />
        <a href="signup">Create an Account</a>
    </div>
  )
}
