import { useState, useContext } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import "../assets/styles/passengerdetails.css";
import { useNavigate } from "react-router-dom";
import FlightContext from "../context/flightcontext";

function PassengerDetails() {
  const navigate = useNavigate();
  const { selectedFlight } = useContext(FlightContext);

  const [formData, setFormData] = useState({
  passenger_name: "",
  email: "",
  phone: "",
  // seat_number: "A1",
  // passengers: 1,
  // seat_number: localStorage.getItem("selectedSeat") || "",
  seat_number: JSON.parse(localStorage.getItem("selectedSeats") || "[]").join(", "),
  passengers: Number(localStorage.getItem("passengers")) || 1,
  flight: selectedFlight?.id || "",
});
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async () => {
    console.log(formData);
  try {
    const response = await axios.post(
  "http://127.0.0.1:8000/api/bookings/",
  formData
);

console.log(response.data);

const bookingId = response.data.id;

localStorage.setItem("bookingId", bookingId);
localStorage.setItem("passengerName", formData.passenger_name);
localStorage.setItem("seatNumber", formData.seat_number);

    alert("Booking Saved Successfully!");
    navigate("/payment");

  } catch (error) {
  console.log(error.response.data);
  alert("Booking Failed");
}
};

  return (
    <>
      <Navbar />

      <div className="container py-5">

        <div className="passenger-card">

          <h2 className="text-center mb-4">
            Passenger Details
          </h2>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="passenger_name"
                className="form-control"
                placeholder="Enter Full Name"
                value={formData.passenger_name}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter Email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Mobile Number</label>
              <input
                type="text"
                name="phone"
                className="form-control"
                placeholder="Enter Mobile Number"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="text-center mt-4">
            <button
              className="btn btn-success btn-lg px-5"
              onClick={handleSubmit}
            >
              Continue to Payment
            </button>
          </div>

        </div>

      </div>
    </>
  );
}

export default PassengerDetails;