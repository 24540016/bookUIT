import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-slate-800 text-white p-4 flex justify-between">
      <h1 className="font-bold">BookVerse</h1>

      <div className="flex gap-4">
        <Link to="/home">Home</Link>
        <Link to="/explore">Explore</Link>
        <Link to="/library">Library</Link>
      </div>
    </nav>
  )
}

export default Navbar