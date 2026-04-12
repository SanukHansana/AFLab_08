import React from 'react'
import Button from './Button'

function Banner({ message, buttonText }) {
  return (
    <div style={{ backgroundColor: '#f2f2f2', padding: '20px', marginTop: '20px' }}>
      <h2>{message}</h2>
      <Button variant="primary" size="medium">{buttonText}</Button>
    </div>
  )
}

export default Banner
