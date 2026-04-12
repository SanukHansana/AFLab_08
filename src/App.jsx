import './App.css'
import Banner from './components/Banner'
import Button from './components/Button'
import Card from './components/Card'
import Footer from './components/Footer'
import Greeting from './components/Greeting'
import NavBar from './components/NavBar'
import Testimonial from './components/Testimonial'
import heroImage from './assets/wall.jpg'
import customerPhoto from './assets/customer.svg'

function App() {
  return (
      <div>
        <NavBar />
        <Greeting />
        <Banner
          message="Special Offer: Get started with our service today."
          buttonText="Learn More"
        />

        <Card
          image={heroImage}
          title="Web Design Service"
          description="This card displays an image, title, and description for a sample service."
        />

        <div style={{ marginTop: '20px' }}>
          <h2>Button Component</h2>
          <Button variant="primary" size="small">Small Button</Button>
          <Button variant="secondary" size="medium">Medium Button</Button>
          <Button variant="outline" size="large">Large Button</Button>
        </div>

        <Testimonial
          quote="This service was very useful and easy to understand."
          name="Sanuk Hansana"
          photo={customerPhoto}
        />

        <Footer />
      </div>
  )
}


export default App
