import React, { useState, useEffect} from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Nav from "./Nav";
import Homepage from "./pages/Homepage";
import Formpage from "./pages/Formpage";
import Productpage from "./pages/Productpage";


function App() {
  
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  // fetching books from local server
  useEffect(() => {
    fetch("http://localhost:3000/books")
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.error(err));
  }, []);

  // function to add new book
  function handleAddBook(newBookData) {
    fetch("http://localhost:3000/books", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newBookData),
    })
      .then((res) => res.json())
      .then((newBook) => {
        setBooks((currentBooks) => [...currentBooks, newBook]);
      });
  }
  // function to delete a book
function handleDeleteBook(id) {
  fetch(`http://localhost:3000/books/${id}`, {
    method: "DELETE",
  }).then(() => {
    setBooks((currentBooks) =>
      currentBooks.filter((book) => book.id !== id)
    );
  });
}

// function to edit a book
function handleEditBook(id, updatedBook) {
  fetch(`http://localhost:3000/books/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedBook),
  })
    .then((res) => res.json())
    .then((editedBook) => {
      setBooks((currentBooks) =>
        currentBooks.map((book) =>
          book.id === id ? editedBook : book
        )
      );
    });
}

const filteredBooks = books.filter((book) =>
  book.title.toLowerCase().includes(search.toLowerCase()) ||
  book.author.toLowerCase().includes(search.toLowerCase())
);

  return(

    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={ <Homepage />}/>
        <Route path="/productpage" element={ <Productpage books={filteredBooks} search={search} setSearch={setSearch} onDeleteBook={handleDeleteBook} onEditBook={handleEditBook}/> } />
        <Route path="/formpage" element={ <Formpage onAddBook={handleAddBook}/>}  />
      </Routes>
    </BrowserRouter>
  )
}

export default App;

