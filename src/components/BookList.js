import React, { useEffect, useState } from "react";
import axios from "axios";
import AddBook from "./AddBook";

const BookList = () => {
    const [books, setBooks] = useState([]);
    const [editingBook, setEditingBook] = useState(null);
    const [updatedBook, setUpdatedBook] = useState({ title: "", author: "", price: "" });

    // Fetch all books
    const fetchBooks = () => {
        axios.get("http://localhost:8080/books/")
            .then((response) => setBooks(response.data))
            .catch((error) => console.error("Error fetching books:", error));
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    // Delete book
    const handleDelete = (id) => {
        if (window.confirm("🗑️ Are you sure you want to delete this book?")) {
            axios
                .delete(`http://localhost:8080/books/${id}`)
                .then(() => {
                    alert("✅ Book deleted successfully!");
                    setBooks(books.filter((book) => book.id !== id));
                })
                .catch((error) => {
                    console.error("Error deleting book:", error);
                    alert("❌ Failed to delete book. Please try again.");
                });
        }
    };


    // Edit & update book
    const handleEdit = (book) => {
        setEditingBook(book);
        setUpdatedBook(book);
    };

    const handleUpdate = () => {
        axios.put(`http://localhost:8080/books/${editingBook.id}`, updatedBook)
            .then(() => {
                alert("✅ Book updated successfully!");
                setEditingBook(null);
                fetchBooks();
            })
            .catch((error) => console.error("Error updating book:", error));
    };

    return (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
      gap: "20px",
      flexWrap: "wrap", // ✅ Responsive
      padding: "20px",
    }}
  >
    {/* Add Book Form */}
    <div style={{ flex: "0 0 350px" }}>
      <AddBook onBookAdded={fetchBooks} />
    </div>

    {/* Book List */}
    <div style={{ flex: "1 1 500px", minWidth: "350px" }}>
    <h2 className="text-3xl font-bold text-center text-indigo-700 mb-3">
        📚 Book List
      </h2>

      {books.length === 0 ? (
        <p className="text-gray-500 text-center">No books found.</p>
      ) : (
        <ul className="space-y-4">
          {books.map((book) => (
            <li
              key={book.id}
              className="bg-white shadow-md rounded-lg p-4 flex justify-between items-center hover:shadow-lg transition"
            >
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {book.title}
                </h3>
                <p className="text-gray-600">
                  {book.author} — ₹{book.price}
                </p>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => handleEdit(book)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded-md transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(book.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md transition"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Edit Section stays same */}
      {editingBook && (
  <div
    style={{
      backgroundColor: "#ffffff",
      padding: "16px",
      borderRadius: "10px",
      marginTop: "20px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    }}
  >
    <h3
      style={{
        color: "#2E86C1",
        fontWeight: "bold",
        marginBottom: "12px",
        textAlign: "center",
      }}
    >
      ✏️ Edit Book
    </h3>

    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
      <input
        type="text"
        value={updatedBook.title}
        onChange={(e) =>
          setUpdatedBook({ ...updatedBook, title: e.target.value })
        }
        className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
        placeholder="Title"
      />
      <input
        type="text"
        value={updatedBook.author}
        onChange={(e) =>
          setUpdatedBook({ ...updatedBook, author: e.target.value })
        }
        className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
        placeholder="Author"
      />
      <input
        type="number"
        value={updatedBook.price}
        onChange={(e) =>
          setUpdatedBook({ ...updatedBook, price: e.target.value })
        }
        className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
        placeholder="Price"
      />

      <button
        onClick={handleUpdate}
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md transition"
      >
        ✔ Save
      </button>

      <button
        onClick={() => setEditingBook(null)}
        className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition"
      >
        ✖ Cancel
      </button>
    </div>
  </div>
)}

    </div>
  </div>
);

};

export default BookList;
