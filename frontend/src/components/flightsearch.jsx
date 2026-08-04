import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import FlightContext from "../context/flightcontext";

function FlightSearch() {
  const navigate = useNavigate();
  const { setFlightData } = useContext(FlightContext);

  const [formData, setFormData] = useState({
    tripType: "One Way",
    from: "",
    to: "",
    departureDate: "",
    passengers: 1,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  localStorage.setItem("passengers", formData.passengers);

  const handleSearch = () => {
    if (
      formData.from === "" ||
      formData.to === "" ||
      formData.departureDate === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    setFlightData(formData);
    navigate("/search-results");
  };

  return (
    <div className="search-card">

      <h3 className="text-center mb-4">Search Your Flight</h3>

      <div className="d-flex justify-content-center mb-4">

        <div className="form-check me-4">
          <input
            className="form-check-input"
            type="radio"
            name="tripType"
            value="One Way"
            checked={formData.tripType === "One Way"}
            onChange={handleChange}
          />
          <label className="form-check-label">
            One Way
          </label>
        </div>

        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            name="tripType"
            value="Round Trip"
            checked={formData.tripType === "Round Trip"}
            onChange={handleChange}
          />
          <label className="form-check-label">
            Round Trip
          </label>
        </div>

      </div>

      <div className="row g-3">

        <div className="col-md-3">
          <label className="form-label">From</label>
          <input
            type="text"
            name="from"
            className="form-control"
            placeholder="Chennai"
            value={formData.from}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-3">
          <label className="form-label">To</label>
          <input
            type="text"
            name="to"
            className="form-control"
            placeholder="Dubai"
            value={formData.to}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-3">
          <label className="form-label">Departure</label>
          <input
            type="date"
            name="departureDate"
            className="form-control"
            value={formData.departureDate}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-3">
          <label className="form-label">Passengers</label>
          <select
            name="passengers"
            className="form-select"
            value={formData.passengers}
            onChange={handleChange}
          >
            <option value="1">1 Passenger</option>
            <option value="2">2 Passengers</option>
            <option value="3">3 Passengers</option>
            <option value="4">4 Passengers</option>
            <option value="5">5 Passengers</option>
          </select>
        </div>

      </div>

      <div className="text-center mt-4">
        <button
          className="btn btn-warning btn-lg px-5"
          onClick={handleSearch}
        >
          Search Flights
        </button>
      </div>

    </div>
  );
}

export default FlightSearch;