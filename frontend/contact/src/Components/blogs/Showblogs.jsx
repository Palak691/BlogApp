import React, { useEffect, useState } from "react";
import "./Showblogs.css";
import { useNavigate } from "react-router-dom";

// decode token to get current user
// install npm install jwt-decode
// import npm install jwt-decode@3.1.2
import jwt_decode from 'jwt-decode';


 
export const Showblogs = () => {
  const nav = useNavigate()
  const [blogs, setBlogs] = useState([]);

  //  only logged-in user have accees to delete and edit
  const token = localStorage.getItem('token');
  const currentUser = token ? jwt_decode(token) : null;

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await fetch("http://localhost:8080/allblogs");
        const data = await res.json();
        setBlogs(data);
      } catch (err) {
        console.log(err);
      }
    }
    fetchBlogs();
  }, []);
 

   async function deletebtn(id){
    try{
      const res = await fetch(`http://localhost:8080/allblogs/${id}`,{
        method : "DELETE",
        headers : {
          Authorization : `Bearer ${localStorage.getItem('token')}`
        }


      })
      const data =  await res.json();
       alert(data.msg)
       setBlogs((prev)=>prev.filter((b)=>b._id !== id))
    }catch(err){

    }


   }
  //  copy
  async function copyContent(content){
    try{

      await navigator.clipboard.writeText(content);
      alert('Content Copied');
    }catch(err){
       console.log(err)
       alert('Failed to copy')
    }

  }
  //share
  async function shareBlog(blog){
  //   if (!navigator.share) {
  //   alert("Sharing not supported on this device");
  //   return;
  // }
    try{
      await navigator.share({
        title : blog.title,
        content : blog.content,
        url : window.location.href
      })
      
    }catch(err){
      alert(`Could not share`)
      console.log(err)
    }
  }
  const user = localStorage.getItem('fullName');
  if(!user) return nav('/')
  return (
    <>
      <h2 className="heading">VIEW ALL BLOGS</h2>

      <div className="cards">
        {blogs.map((val, index) => (
          <div className="card" key={index}>
            
            {/* image */}
          {val.image && (
  <img src={`http://localhost:8080/uploads/${val.image}`} alt="blog" className="blog-image"
  />
)}


            {/* Blog content */}
            <div className="card-content">
              <h3 className="title">{val.title}</h3>
              <p className="contentt">{val.content}</p>
            </div>

            <hr />

            {/* Author info */}
            <div className="author">
              <h4>Author: {val.fullName}</h4>
              <p>Email: {val.email}</p>
              {/* <p>id : {val._id}</p> */}
            </div>

            {/* Buttons */}
            <div className="btns">
              {
                currentUser && val.email === currentUser.email && (
                  <>
                   <button onClick={()=>nav(`/edit/${val._id}`)}>Edit</button>
              <button className="danger" onClick={()=>deletebtn(val._id)}>Delete</button>
                  </>
                )
              }
             
              
              {/* copy */}
              <button onClick={()=>copyContent(val.content)}>Copy</button>
              <button onClick={()=>shareBlog(val)}>Share</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
