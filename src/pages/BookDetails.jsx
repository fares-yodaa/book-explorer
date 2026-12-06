import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function BookDetails() {
    const { id } = useParams()
    const [book, setBook] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setLoading(true)
        axios.get(`https://openlibrary.org/works/${id}.json`)
            .then((response) => {
                console.log(response.data)
                setBook(response.data)
                setLoading(false)
            })
    }, [id])

    if (loading || !book) {
        return <div>loading...</div>
    }

    let description = 'no description available.'
    if (typeof book.description === 'string') {
        description = book.description
    } else if (book.description && book.description.value) {
        description = book.description.value
    }

    return (
        <div>
            <h1>{book.title}</h1>
            <p>{description}</p>
            {book.covers && book.covers.length > 0 ? (
                <img
                    src={`https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`}
                    alt={book.title}
                />
            ) : (
                <span>no cover</span>
            )}
            <p>
                <Link to="/books">back to books</Link>
            </p>
        </div>
    )
}

export default BookDetails
