import React, { useState } from "react"

export default function Formpage( {onAddBook}) {
  const [image, setImage] = useState("");  
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");


  function handleSubmit(e) {
    e.preventDefault();

    const newBook = {
      title,
      author,
      price: Number(price),
      imageUrl: image,
    };

    onAddBook(newBook);

    setTitle("");
    setAuthor("");
    setPrice("");
    setImage("");
  }


    return <div className="form-container">
        <h4>Enter details to add a new book</h4>
        
        <form className="book-form" onSubmit={handleSubmit}>
            <input 
               type="text" 
               name="title" 
               placeholder="Book title"
               className="input-text"
               value={title}
               onChange={ (e) => setTitle(e.target.value)}
            />
            <br />
            <input 
               type="text" 
               name="author" 
               placeholder="Author" 
               className="input-text"
               value={author}
               onChange={ (e) => setAuthor(e.target.value)}
             />
             
             <input 
               type="text" 
               name="price" 
               placeholder="Price" 
               className="input-text"
               value={price}
               onChange={ (e) => setPrice(e.target.value)}
             />
             
             <input 
               type="text" 
               name="image" 
               placeholder="Enter image URL..." 
               className="image-url"
               value={image}
               onChange={ (e) => setImage(e.target.value)}
             />
             
            <button className="btn" type="submit">Add Book</button>
        </form>    

        
    </div>
}




 