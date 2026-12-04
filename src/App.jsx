import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Books from './pages/Books'
import BookDetails from './pages/BookDetails'
import Navbar from './components/navbar'
import Footer from './components/Footer'
function App() {
  return (
    <>
      <section id="center">
        <div className="app">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/books" element={<Books />} />
            <Route path="/books/:id" element={<BookDetails />} />
          </Routes>
        </div>
       <Footer />
      </section>
    </>
  )
}

export default App
