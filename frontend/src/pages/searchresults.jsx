import { useContext, useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import FlightCard from "../components/flightcard";
import FlightContext from "../context/flightcontext";
import "../assets/styles/searchresults.css";

function SearchResults() {
  const { flightData } = useContext(FlightContext);
  const [flights, setFlights] = useState([]);

  useEffect(() => {
    axios
      .get(
        `http://127.0.0.1:8000/api/flights/?source=${flightData.from}&destination=${flightData.to}`
      )
      .then((response) => {
        setFlights(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [flightData]);

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <div className="search-summary mb-5">
          <h2>Available Flights</h2>

          <div className="row mt-4">
            <div className="col-md-3">
              <strong>From</strong>
              <p>{flightData.from}</p>
            </div>

            <div className="col-md-3">
              <strong>To</strong>
              <p>{flightData.to}</p>
            </div>

            <div className="col-md-3">
              <strong>Date</strong>
              <p>{flightData.departureDate}</p>
            </div>

            <div className="col-md-3">
              <strong>Passengers</strong>
              <p>{flightData.passengers}</p>
            </div>
          </div>
        </div>

        {flights.length > 0 ? (
          flights.map((flight) => (
            <FlightCard
              key={flight.id}
              flight={flight}
            />
          ))
        ) : (
          <h3 className="text-center text-danger">
            No Flights Found
          </h3>
        )}

      </div>
    </>
  );
}

export default SearchResults;