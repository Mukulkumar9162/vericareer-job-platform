import React from "react";
import { Link } from "react-router-dom";
import "./NotFound.css";
export default function NotFound() {
  return (
    <div className="page-shell notfound">
      <div>
        <h1>404</h1>
        <h2>That page wandered off.</h2>
        <p>The route you requested does not exist.</p>
        <Link to="/">Back to home</Link>
      </div>
    </div>
  );
}
