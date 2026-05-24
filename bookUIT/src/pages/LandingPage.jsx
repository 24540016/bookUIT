import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

function LandingPage() {
  return (
    <div>
      <Navbar />
      <h1>LandingPage</h1>
    </div>
  )
}

function LandingPage() {
  return (
    <div>
      <h1>BookVerse</h1>
      <p>Read Anywhere</p>
    </div>
  )
}

function LandingPage() {
  return (
    <div>

      <h1>Landing Page</h1>

      <Link to="/login">
        Login
      </Link>

    </div>
  )
}

export default LandingPage