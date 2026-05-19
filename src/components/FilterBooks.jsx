import BookContext from '../contexts/BookContext';
import { useContext } from 'react';

export default function FilterBooks({ filter, setFilter }) {
  const { book } = useContext(BookContext);

  const readCount = book.filter((item) => item.status === 'Read').length;

  const unreadCount = book.filter((item) => item.status === 'Unread').length;

  return (
    <div className="mb-4">
      <button
        className="btn btn-outline-primary me-2"
        onClick={() => setFilter('All')}
      >
        All Books ({book.length})
      </button>

      <button
        className="btn btn-outline-success me-2"
        onClick={() => setFilter('Read')}
      >
        Read Books ({readCount})
      </button>

      <button
        className="btn btn-outline-warning"
        onClick={() => setFilter('Unread')}
      >
        Unread Books ({unreadCount})
      </button>
    </div>
  );
}
