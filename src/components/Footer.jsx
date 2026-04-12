import React from 'react'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ marginTop: '30px', padding: '20px', borderTop: '1px solid #ccc' }}>
      <p>&copy; {year} Sank. All rights reserved.</p>
      <p>
        <a href="https://www.facebook.com/sanuk.hansana.5" target="_blank" rel="noreferrer">Facebook</a> |{' '}
        <a href="https://www.instagram.com/sanukhansana/" target="_blank" rel="noreferrer">Instagram</a> |{' '}
        <a href="https://www.linkedin.com/in/sanuk-hansana/" target="_blank" rel="noreferrer">LinkedIn</a>
      </p>
    </footer>
  )
}

export default Footer
