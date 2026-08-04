import "../assets/styles/home.css";
import FlightSearch from "./FlightSearch";
import { Link } from "react-router-dom";

function HeroSection() {
  // 
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  return (
    <section className="hero">
      <div className="container text-center">

        <h1>Fly Beyond Boundaries ✈️</h1>
        <p>Book your flights easily at the best prices.</p>

        {!isLoggedIn ? (
          <>
            <div className="mt-4">
              <Link
                to="/login"
                className="btn btn-primary btn-lg me-3"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="btn btn-outline-light btn-lg"
              >
                Register
              </Link>
            </div>

            <h5 className="text-white mt-4">
              Please login to search and book flights.
            </h5>
          </>
        ) : (
          <FlightSearch />
        )}

      </div>
    </section>
  );
}

export default HeroSection;