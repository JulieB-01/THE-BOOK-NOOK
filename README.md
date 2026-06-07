## THE BOOK NOOOK
* The Book Nook is a library/bookshop. This app is an administrator portal that allows users to see the books in stock, add a new book, delete a book, search for and edit book details.

### Tools and resources
* Text editor eg VS Code
* Version Control (Github)
* Developer tools
* React + Vite
* Endpoint; http://localhost:3000/books

### Process
* The parent component, App.jsx stores state for books and search results.  Through clients side routing, it returns 3 pages, the Homepage, Productpage and Form page. <Link></Link> allows navigation between pages without a re-render. Functions to fetch books from the server, add,delete,and edit books are initialized at App.jsx.

- The home page contains a general introductory statement. 

- The form page allows input of new book details, utilizing POST method in submisssion.

- The product page is the main catalogue page, displaying the differnt books fetchd, and with a search form for dynamically searching for a book.

### Styling
- Apply relevant styling using CSS, implementing a responsive design for various screen sizes.

### Document and Maintain
- Add project to github. Commit and push further changes.



