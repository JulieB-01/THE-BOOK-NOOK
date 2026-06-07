import React from "react"
import Productcard from "./Productcard";


function Productpage({
  books,
  search,
  setSearch,
  onDeleteBook,
  onEditBook,
}) {
  return (
    <div className="product-container">
      <input
        type="text"
        placeholder="Search by title or author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {books.length === 0 ? (
        <p>No books found</p>
      ) : (
        books.map((book) => (
          <Productcard
            key={book.id}
            book={book}
            onDeleteBook={onDeleteBook}
            onEditBook={onEditBook}
          />
        ))
      )}
    </div>
  );
}

export default Productpage;



