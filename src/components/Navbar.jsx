import { Link } from 'react-router-dom'
function Navbar() {
    return (
        <div className="navbar">
            <Link to="/">home</Link>
            <Link to="/books">books</Link>
            <Link to="/books/:id">book details</Link>
        </div>
    )
}

export default Navbar;