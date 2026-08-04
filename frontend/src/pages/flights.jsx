import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import FlightCard from "../components/flightcard";
import Footer from "../components/footer";

function Flights() {
  const [flights, setFlights] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/flights/")
      .then((response) => {
        setFlights(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <h2 className="mb-4 text-center">All Flights</h2>

        {flights.length > 0 ? (
          flights.map((flight) => (
            <FlightCard key={flight.id} flight={flight} />
          ))
        ) : (
          <h5 className="text-center">No Flights Available</h5>
        )}
      </div>
      <Footer />
    </>
  );
}


export default Flights;