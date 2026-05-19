import { Link } from 'react-router-dom';

export default function Nav() {
  return (
    <div className="container py-4">
      <nav className="d-flex align-items-center gap-4">
        <Link
          to="/"
          className="nav-link fw-bold fs-1 p-0 m-0"
          style={{ color: 'darkblue', lineHeight: '1' }}
        >
          Your Personal Libarary
        </Link>

        <Link
          to="/addBooks"
          className="nav-link px-3 py-2 rounded text-primary fw-semibold"
        >
          Add Books
        </Link>
      </nav>
    </div>
  );
}
