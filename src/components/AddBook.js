import React, { useState } from "react";
import axios from "axios";

const AddBook = ({ onBookAdded }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newBook = { title, author, price };

    axios.post("http://localhost:8080/books/", newBook)
      .then((response) => {
        console.log("Book added:", response.data);
        onBookAdded(); // refresh book list
        setTitle("");
        setAuthor("");
        setPrice("");
      })
      .catch((error) => {
        console.error("Error adding book:", error);
      });
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>Add New Book</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
          style={{ marginLeft: "10px" }}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          style={{ marginLeft: "10px" }}
        />
        <button type="submit" style={{ marginLeft: "10px" }}>
          Add Book
        </button>
      </form>
    </div>
  );
};

export default AddBook;
