import React from 'react'

export const Resources = () => {
  return (
    <div className='products'
      style={{
        display: "flex", justifyContent: "center",
        alignItems: "center", background: "black",
        flexDirection: "column", width: '100vw', height: "90vh", opacity: "1"
      }}>
      <div style={{
        display: "flex", justifyContent: "center", alignItems: "center",
        flexDirection: "column", gap: "1rem", background: "white", padding: "22px",
        borderRadius: "15px", width: "20vw"
      }}>
        <a href="">Support Center</a>
        <a href="">WordPress News</a>
        <a href="">Bussines Name Generator</a>
        <a href="">Logo Maker</a>
        <a href="">Discover New Posts</a>
        <a href="">Popular Tags</a>
        <a href="">Blog Search</a>


      </div>

    </div>
  )
}
