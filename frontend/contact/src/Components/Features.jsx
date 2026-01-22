import React from 'react'

export const Features = () => {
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
       <div style={{margin: "24px"}}>
        <a href="">OverView<i class="fa-solid fa-book-bookmark"></i></a>
     <hr />
      </div>
      <a href="">WordPress Theme</a>
      <a href="">WordPress Plugins</a>
      <a href="">WordPress Patters</a>
      <a href="">Google App</a>
      
      <br /><br />
      
      </div>
      
    </div>
  )
}
