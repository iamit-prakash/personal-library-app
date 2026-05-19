import BookContext from '../contexts/BookContext';
import { useContext } from 'react';
import FilterBooks from '../components/FilterBooks';
import { useState } from 'react';

export default function AllBook() {
  const [filter, setFilter] = useState('All');
  const { book, setBook } = useContext(BookContext);

  const toggleStatus = (id) => {
    setBook(
      book.map((book) =>
        book.id === id
          ? {
              ...book,
              status: book.status === 'Read' ? 'Unread' : 'Read',
            }
          : book
      )
    );
  };

  const deleteBook = (id) => {
    setBook(book.filter((item) => item.id !== id));
  };

  const filteredBooks =
    filter === 'Read'
      ? book.filter((item) => item.status === 'Read')
      : filter === 'Unread'
      ? book.filter((item) => item.status === 'Unread')
      : book;

  return (
    <div className=" container py-4  gap-2">
      <FilterBooks filter={filter} setFilter={setFilter} />
      {filteredBooks.map((book) => (
        <div key={book.id}>
          <h1>{book.title}</h1>
          <p>Author: {book.author}</p>
          <button
            className="btn btn-primary me-2"
            onClick={() => toggleStatus(book.id)}
          >
            {book.status}
          </button>

          <button
            className="btn btn-primary"
            onClick={() => deleteBook(book.id)}
          >
            Delete This Book
          </button>
          <hr />
        </div>
      ))}
    </div>
  );
}
