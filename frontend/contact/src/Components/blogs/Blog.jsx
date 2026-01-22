import React, { useEffect, useState } from 'react'
import './blog.css'
import { useNavigate, useParams } from 'react-router-dom';

export const Blog = () => {
  const {id} = useParams();//
  const [image, setImage] = useState(null);


  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  const [state, setState] = useState({
    title : "",
    content : ""

  });




  //show prev values if id present
  useEffect(()=>{
    if(!id) return // return nothing
    const res = fetch('http://localhost:8080/allblogs')
    .then((res)=>res.json())
    .then((data)=>{
    const blog = data.find((b)=> b._id === id);
    if(!blog){
      alert('blog not found!')
      nav('/');
      return;
    }
    setState({
      title : blog.title,
      content : blog.content
    })
    setLoading(false)
  })
  .catch((err)=>{
    alert('Error loading blog')
    setLoading(false)
  })
  },[id])



//createblog
  const inputHandler = (evt)=>{
    setState({...state, [evt.target.name] : evt.target.value});
  }


//submit handler creat or edit
  const onSubmit = async (evt)=> {
    evt.preventDefault();
    console.log(state);
    const token = localStorage.getItem('token');
    // multer
     const formData = new FormData();
  formData.append("title", state.title);
  formData.append("content", state.content);

  if (image) {
    formData.append("image", image);
  }

    try{

        const url = id? `http://localhost:8080/allblogs/${id}`: //edit
             'http://localhost:8080/blogs';//create
        const methods = id?  "PUT" :  "POST";

        const res = await fetch(url , {
          method : methods,
          headers : {
            // 'Content-Type' : 'application/json',
             Authorization : `Bearer ${token}`
          },
          // body : JSON.stringify(state)
          body : formData
        })
      
          const data = await res.json();
          console.log('data', data);
          if(res.status === 200){
            alert(data.msg);
            //get token from local Storage

            setState({
              title : '',
              content : ''
            })

            nav('/options', {state : {blogId : data.blogId}})
            
          }
    }catch(err){
      console.log(err);
      alert('Something went wrong!')
    }
    

  }

  if(loading){
    return <h2>loading....</h2>
  }
  return (
    <div className='blogging'>
      <form  onSubmit={onSubmit}>
        <input type="file" accept="image/*" name='image' onChange={(e) => setImage(e.target.files[0])}
        />  
   <h1>{id? "EDIT YOUR BLOG" :"CREATE YOUR BLOG" }</h1><br />
      <input type="text"  placeholder='blog title here' name='title' onChange={inputHandler}
      value={state.title}
      /><br /><br />
      <textarea placeholder='write your content here...' cols={80} rows={30} name = 'content'
      onChange={inputHandler} value={state.content}
    ></textarea>
    <br /><br/>
    <button type='submit'>Submit here</button>
    </form>
    </div>
  )
}


// useEffect(() => {
//   if (!id) return;

//   const fetchBlog = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch('http://localhost:8080/allblogs');
//       const data = await res.json();
//       const blog = data.find(b => b._id === id);
//       if (!blog) {
//         alert('Blog not found!');
//         nav('/');
//         return;
//       }
//       setState({ title: blog.title, content: blog.content });
//     } catch (err) {
//       console.log(err);
//       alert('Error loading blog');
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchBlog();
// }, [id, nav]);
