import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Books() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('https://openlibrary.org/search.json?q=programming')
            .then((response) => {
                console.log(response.data);
                setBooks(response.data.docs);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div>loading...</div>;
    }
    return <div>
        <h1>Books</h1>
        <p>Total: {books.length}</p>
        <ul>
            {books.map((book) => {
                const id = book.key.split('/').pop();
                return (
                    <li key={book.key}>
                        <Link to={`/books/${id}`}>
                            {book.cover_i ? (
                                <img src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`} alt={book.title} />
                            ) : (
                                <span>No cover</span>
                            )}
                            <h2>{book.title}</h2>
                            <p>{book.author_name && book.author_name[0]}</p>
                        </Link>
                    </li>
                );
            })}
        </ul>
    </div>;
}

export default Books;
