import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import FlightContext from "../context/flightcontext";

function FlightCard({ flight }) {
  const navigate = useNavigate();
  const { setSelectedFlight } = useContext(FlightContext);

 const handleBookNow = () => {

  // Context-la selected flight save pannudhu
  setSelectedFlight(flight);

  // LocalStorage-la ticket details save pannudhu
  localStorage.setItem("airline", flight.airline);
  localStorage.setItem("flightNumber", flight.flight_number);
  localStorage.setItem("source", flight.source);
  localStorage.setItem("destination", flight.destination);
  localStorage.setItem("travelDate", flight.travel_date);

  navigate("/seat-selection");
};

  return (
    <div className="card flight-card shadow mb-4">
      <div className="card-body">

        <div className="row align-items-center">

          <div className="col-md-3">
            <h4>✈ {flight.airline}</h4>
            <p className="text-muted">{flight.flight_number}</p>
          </div>

          <div className="col-md-2 text-center">
            <h5>{flight.departure_time}</h5>
            <p>{flight.source}</p>
          </div>

          <div className="col-md-2 text-center">
            <h3>➡</h3>
            <small>{flight.duration}</small>
          </div>

          <div className="col-md-2 text-center">
            <h5>{flight.arrival_time}</h5>
            <p>{flight.destination}</p>
          </div>

          <div className="col-md-3 text-center">
            <h4 className="text-primary">
              ₹{flight.price}
            </h4>

            <p>
              Seats Left: {flight.seats_available}
            </p>

            <button
              className="btn btn-primary w-100"
              onClick={handleBookNow}
            >
              Book Now
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

export default FlightCard;