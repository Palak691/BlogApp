import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import './Sign.css'

export const Sign = () => {
 const nav = useNavigate();
 const [state, setstate] = useState({
    fullName : "",
    email : "",
    password : ""
 });

 const onSubmit =  async (evt)=> {
     evt.preventDefault();
     console.log(state);
     
    
     try{

        const res = await fetch("http://localhost:8080/signup",{
       
         method : "POST",
         headers : {'Content-Type' : 'application/json'},
         body : JSON.stringify(state)
       }
     )
     const data = await res.json();
     console.log("data" , data);
     alert(data.msg)
     if(res.status === 200){
    setstate({
     fullName : "",
     email : "",
     password : ""
     });
    nav('/login');
     }
     }catch(err){
      console.log(err)
      alert('Something went Wrong!')
     }

    

     
}

function inputHandler(evt){
    setstate({...state , [evt.target.name] : evt.target.value});
 }


  return (
    <div className='login'>
        <h1>Create Your Account</h1>
        <p>By continuing with any of the options listed, you agree to our <br />
            <a href=""> Terms of Service</a>  and have read our
            <a href=""> Privacy Policy</a>.</p>
        <br />
         <form action="" onSubmit={onSubmit}>
            <input type="text" placeholder='enter name' onChange={inputHandler} name='fullName'
            value={state.fullName}/>
            <br /><br />
              <input type="email"  placeholder='enter email' onChange={inputHandler} 
              name='email'
              value={state.email}/>
              <br /><br />
            <input type="password"  placeholder='enter password' onChange={inputHandler}
            name='password'
            value={state.password}/>
            <br /><br />
            <button type='submit' className='button'>SignUp</button>
         </form>
    </div>
  )
}


 