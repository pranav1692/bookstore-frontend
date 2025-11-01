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
        <div className="p-6 bg-gray-50 min-h-screen">
            <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">
                📚 Book List
            </h2>

            {/* Add Book Form */}
            <div className="mb-8">
                <AddBook onBookAdded={fetchBooks} />
            </div>

            {/* Book List */}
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
                                <h3 className="text-lg font-semibold text-gray-800">{book.title}</h3>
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

            {/* Edit Form */}
            {editingBook && (
                <div className="mt-8 border-t pt-6">
                    <h3 className="text-2xl font-semibold text-indigo-600 mb-4">Edit Book</h3>
                    <div className="flex flex-wrap gap-3 items-center">
                        <input
                            type="text"
                            value={updatedBook.title}
                            onChange={(e) => setUpdatedBook({ ...updatedBook, title: e.target.value })}
                            placeholder="Title"
                            className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                        />
                        <input
                            type="text"
                            value={updatedBook.author}
                            onChange={(e) => setUpdatedBook({ ...updatedBook, author: e.target.value })}
                            placeholder="Author"
                            className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                        />
                        <input
                            type="number"
                            value={updatedBook.price}
                            onChange={(e) => setUpdatedBook({ ...updatedBook, price: e.target.value })}
                            placeholder="Price"
                            className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                        />
                        <button
                            onClick={handleUpdate}
                            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md"
                        >
                            Save
                        </button>
                        <button
                            onClick={() => setEditingBook(null)}
                            className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-md"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BookList;
