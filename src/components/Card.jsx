import React from 'react'

function Card({ image, title, description }) {
  return (
    <div
      style={{
        border: '1px solid #ccc',
        padding: '20px',
        margin: '20px auto',
        maxWidth: '400px',
      }}
    >
      <img src={image} alt={title} style={{ width: '100%', height: 'auto' }} />
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}

export default Card
