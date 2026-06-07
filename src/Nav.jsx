import React from "react";
import { Link } from "react-router-dom";

export default function Nav() {
    return <div className="nav-link">
        <Link to="/">Homepage</Link>
        <Link to="/formpage">Formpage</Link>
        <Link to="/productpage">Productpage</Link>
    </div>
}