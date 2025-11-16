import { useState, useEffect } from 'react'
import BooksApi from '../../api/BooksApi'
import { useNavigate } from 'react-router-dom'

export default function BooksList() {
  const [books, setBooks] = useState([])
  const [errors, setErrors] = useState([])
  const navigate = useNavigate()

const getBooks = async () => {
  try {
    const response = await BooksApi.getBooks();
    console.log("Books API response:", response); 
    setBooks(Array.isArray(response) ? response : []);
  } catch (error) {
    setErrors(error);
  }
};


  const handleDeleteClick = async (bookID) => {
    alert(`Delete Book ${bookID}`)
    try {
      const response = await BooksApi.deleteBook(bookID)
      console.log(`Book Deleted Successfully ${bookID}`)
      getBooks()
    } catch (error) {
      setErrors(error)
    }
  }

  const handleViewClick = (bookID) => {
    navigate(`/view-book/${bookID}`)


  }

  const handleUpdateClick = (book) => {
    alert(`Update Book: ${book}`)
  }

  useEffect(() => {
    getBooks()
  }, [])

  return (
    <div>
      <h2>Books List</h2>
      <table border="1" cellSpacing="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Price</th>
            <th>Rating</th>
            <th>Operations</th>
          </tr>
        </thead>
        <tbody>
          {
            books.map(book => (
              <tr key={book._id}>
                <td>{book._id}</td>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.price}</td>
                <td>{book.rating}</td>
                <td>
                  <button onClick={() => handleViewClick(book._id)}>View</button>
                  <button onClick={() => handleUpdateClick(book)}>Update</button>
                  <button onClick={() => handleDeleteClick(book._id)}>Delete</button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  )
}
