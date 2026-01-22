import React from 'react'

export const Products = () => {

  return (
    <div className='products'
    style={{display : "flex" , justifyContent : "center",
      alignItems : "center" , background: "black" ,
      flexDirection : "column", width : '100vw' , height : "90vh", opacity :"1"
    }}>
      <div style={{display : "flex", justifyContent:"center",alignItems: "center",
      flexDirection : "column", gap : "1rem", background : "white", padding : "22px",
      borderRadius : "15px", width: "20vw" 
      }}>
      <a href="">WordPress Hosting</a>
      <a href="">WordPress for Agencies</a>
      <a href="">Become an Affliate</a>
      <a href="">Domain Names</a>
      <a href="">AI Website Builder</a>
      <a href="">Create a Blog</a>
      <a href="">Newletter</a>
      <a href="">Professional Email</a>
      <a href="">Website Design Services</a>
      <a href="">Commerce</a>
      <a href="">WordPress Studio</a>
      <br /><br />
      <div>
     <hr />
        <a href="">Enterprise WordPress<i class="fa-solid fa-book-bookmark"></i></a>
      </div>
      </div>
      
    </div>
  )
}
