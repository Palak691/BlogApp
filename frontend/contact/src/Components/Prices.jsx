import React from 'react'

export const Prices = () => {
  return (
  <div className='products'
    style={{display : "flex" , justifyContent : "center",
      alignItems : "center" , background: "black" ,
      flexDirection : "column", width : '100vw' , height : "90vh", opacity :"1"
    }}>
      <div style={{display : "flex", justifyContent:"center",alignItems: "center",
      flexDirection : "column", gap : "1rem", background : "white", padding : "22px",
      borderRadius : "15px", width: "20vw", width : "90%", height : "90%"
      }}>
      
      <p className='header'>There is a plan for you </p>
<p className='headertwo'>Choose a plan today and unlock a powerful bundle of features.Or 
  <a href="">  start with our free plan.</a>
 </p>
 <br /><br />
       <button className='button' style={{color : "white" , border : "none ", padding : "12px",
        height : "40px", width : "200px" 
       }}>Pay Yearly  <span style={{color : "green"}}>up to 60% off   </span > <i style={{marginLeft : "10px"}} class="  fa-solid fa-circle-chevron-down"></i></button>
      </div>
    </div>
  )
}
