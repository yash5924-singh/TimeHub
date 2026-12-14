import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="clock-container">
      <h1 className="clock-time">404</h1>
      <h2>Page Not Found</h2>

      <Link to="/" className="home-link">
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;