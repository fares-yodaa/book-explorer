import { Link } from 'react-router-dom'
function Navbar() {
    return (
        <div className="navbar">
            <Link to="/">Home</Link>
            <Link to="/books">Books</Link>
            <Link to="/books/:id">Book Details</Link>
        </div>
    )
}

export default Navbar;