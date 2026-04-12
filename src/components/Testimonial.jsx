import React from 'react'

function Testimonial({ quote, name, photo }) {
  return (
    <div
      style={{
        border: '1px solid #ccc',
        padding: '20px',
        margin: '20px auto',
        maxWidth: '400px',
      }}
    >
      <img
        src={photo}
        alt={name}
        style={{ width: '80px', height: '80px', borderRadius: '50%' }}
      />
      <p>"{quote}"</p>
      <h3>{name}</h3>
    </div>
  )
}

export default Testimonial
