import { useState } from 'react'
import BooksApi from '../../api/BooksApi'

export default function AddBook() {
  const [book, setBook] = useState({
    title: '',
    author: '',
    price: '',
    rating: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setBook(prevBook => ({
      ...prevBook,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await BooksApi.addBook(book)
      console.log('Book added successfully:', response)
      setBook({
        title: '',
        author: '',
        price: '',
        rating: ''
      })
      alert('Book added successfully!')
    } catch (error) {
      console.log(error)
      alert('Error adding book')
    }
  }

  return (
    <div>
      <h2>Add New Book</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label>
          <input
            type="text"
            name="title"
            value={book.title}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Author:</label>
          <input
            type="text"
            name="author"
            value={book.author}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Price:</label>
          <input
            type="number"
            name="price"
            value={book.price}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Rating:</label>
          <input
            type="number"
            name="rating"
            value={book.rating}
            onChange={handleChange}
            min="0"
            max="5"
            step="0.1"
            required
          />
        </div>
        <button type="submit">Add Book</button>
      </form>
    </div>
  )
}
