import React from "react";

function Productcard({ book, onDeleteBook, onEditBook }) {
  return (
    <div className="card">

      <img
        src={book.imageUrl}
        alt={book.title}
        className="book-image"
      />

      <div className="card-content">
        <h2>{book.title}</h2>
        <h3>Author: {book.author}</h3>
        <h5>KES {book.price}</h5>
      </div>

      <div className="card-actions">
        <button
          className="edit-btn"
          onClick={() => onEditBook(book.id, { title: book.title })}
        >
          Edit book
        </button>

        <button
          className="del-btn"
          onClick={() => onDeleteBook(book.id)}
        >
          Remove book
        </button>
      </div>
    </div>
  );
}

export default Productcard;