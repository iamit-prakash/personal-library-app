import BookContext from "../contexts/BookContext";
import { useContext, useState } from "react";

export default function AddBooks() {
  const { book, setBook } = useContext(BookContext);

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    status: "Unread"
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newBook = {
      id: Date.now(),
      title: formData.title,
      author: formData.author,
      status: formData.status
    };

    setBook([...book, newBook]);

    setFormData({
      title: "",
      author: "",
      status: "Unread"
    });
  };

  return (
    <div className="container py-4">
      <h1>Add Book</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Enter Title"
          className="form-control mb-3"
          value={formData.title}
          onChange={handleChange}
        />

        <input
          type="text"
          name="author"
          placeholder="Enter Author"
          className="form-control mb-3"
          value={formData.author}
          onChange={handleChange}
        />

        <select
          name="status"
          className="form-select mb-3"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="Unread">Unread</option>
          <option value="Read">Read</option>
        </select>

        <button className="btn btn-success">
          Add Book
        </button>
      </form>
    </div>
  );
}