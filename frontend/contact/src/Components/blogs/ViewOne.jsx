import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import './ViewOne.css'  // import the CSS

export const ViewOne = () => {
  const {id} = useParams()
  const [view, setView] = useState(null)

  useEffect(()=>{
      async function fetchBlog(){
          try{
              const res = await fetch(`http://localhost:8080/viewOne/${id}`);
              const data = await res.json();
              setView(data)
          } catch(err){
              console.log(err)
          }
      }
      fetchBlog()
  },[id])

  if(!view) return <h2>Loading....</h2>
 
  return (
    <div className="viewone-container">
        <div style={{display : "flex", justifyContent : "center", alignContent:"center"}}>
         <img src= {`http://localhost:8080/uploads/${view.image}`}/>
         </div>
        <h1>{view.title}</h1>
        <p>{view.content}</p>
        <div className="author">Author: {view.fullName} | {view.email}</div>
    </div>
  )
}
