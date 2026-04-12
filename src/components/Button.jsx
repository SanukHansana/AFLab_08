import React from 'react'

function Button({ children, variant = 'primary', size = 'medium' }) {
  const baseStyle = {
    border: 'none',
    cursor: 'pointer',
    margin: '5px',
  }

  const variantStyles = {
    primary: {
      backgroundColor: 'blue',
      color: 'white',
    },
    secondary: {
      backgroundColor: 'gray',
      color: 'white',
    },
    outline: {
      backgroundColor: 'white',
      color: 'black',
      border: '1px solid black',
    },
  }

  const sizeStyles = {
    small: {
      padding: '6px 12px',
      fontSize: '12px',
    },
    medium: {
      padding: '8px 16px',
      fontSize: '14px',
    },
    large: {
      padding: '10px 20px',
      fontSize: '16px',
    },
  }

  return (
    <button style={{ ...baseStyle, ...variantStyles[variant], ...sizeStyles[size] }}>
      {children}
    </button>
  )
}

export default Button
