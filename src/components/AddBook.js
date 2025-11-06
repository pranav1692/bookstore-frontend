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
        onBookAdded(); 
        setTitle("");
        setAuthor("");
        setPrice("");
      })
      .catch((error) => {
        console.error("Error adding book:", error);
      });
  };

  return (
    <div
      style={{
        marginBottom: "20px",
        padding: "20px",
        borderRadius: "12px",
        backgroundColor: "#f8f9fa",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        width: "350px",
        margin: "0 auto",
      }}
    >
      <h3
        style={{
          textAlign: "center",
          color: "#2E86C1",
          fontWeight: "bold",
          marginBottom: "15px",
          textTransform: "uppercase",
          letterSpacing: "1px",
          borderBottom: "2px solid #2E86C1",
          paddingBottom: "5px",
          width: "fit-content",
          margin: "0 auto 20px auto",
        }}
      >
        Add New Book
      </h3>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "10px 14px",
            borderRadius: "20px",
            border: "1px solid #ccc",
            outline: "none",
            marginBottom: "10px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
            transition: "box-shadow 0.2s ease",
          }}
          onFocus={(e) => (e.target.style.boxShadow = "0 0 8px rgba(46,134,193,0.5)")}
          onBlur={(e) => (e.target.style.boxShadow = "0 2px 5px rgba(0,0,0,0.15)")}
        />

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "10px 14px",
            borderRadius: "20px",
            border: "1px solid #ccc",
            outline: "none",
            marginBottom: "10px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
            transition: "box-shadow 0.2s ease",
          }}
          onFocus={(e) => (e.target.style.boxShadow = "0 0 8px rgba(46,134,193,0.5)")}
          onBlur={(e) => (e.target.style.boxShadow = "0 2px 5px rgba(0,0,0,0.15)")}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "10px 14px",
            borderRadius: "20px",
            border: "1px solid #ccc",
            outline: "none",
            marginBottom: "10px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
            transition: "box-shadow 0.2s ease",
          }}
          onFocus={(e) => (e.target.style.boxShadow = "0 0 8px rgba(46,134,193,0.5)")}
          onBlur={(e) => (e.target.style.boxShadow = "0 2px 5px rgba(0,0,0,0.15)")}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            padding: "10px 0",
            borderRadius: "20px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "15px",
            marginTop: "5px",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#45a049")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#4CAF50")}
        >
          Add Book
        </button>
      </form>
    </div>
  );
};

export default AddBook;
