import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Nav from "./Nav";
import Homepage from "./pages/Homepage";
import Formpage from "./pages/Formpage";
import Productpage from "./pages/Productpage";


function App() {
  return(

    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={ <Homepage />}/>
        <Route path="/formpage" element={ <Formpage />}  />
        <Route path="/productpage" element={ <Productpage/> } />
      </Routes>
    </BrowserRouter>
  )
}