import { useNavigate } from "react-router-dom";

export default function Homepage() {
    const navigate = useNavigate();

    function handleGetStarted() {
    navigate("/productpage");
  }

    return <div className="homepage-container">
        <h2>The Book Nook</h2>
        <p>Your one-stop-shop for all your favourite books</p>
        <button className="hp-btn" onClick={handleGetStarted}>Get started</button>
    </div>
}