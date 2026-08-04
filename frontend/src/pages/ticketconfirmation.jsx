import Navbar from "../components/Navbar";
import "../assets/styles/ticketconfirmation.css";
import { useNavigate } from "react-router-dom";

function TicketConfirmation() {
  const navigate = useNavigate();

  const passengerName = localStorage.getItem("passengerName");
  const bookingId = localStorage.getItem("bookingId");

  const airline = localStorage.getItem("airline");
  const flightNumber = localStorage.getItem("flightNumber");
  const source = localStorage.getItem("source");
  const destination = localStorage.getItem("destination");
  const travelDate = localStorage.getItem("travelDate");
  const seatNumber = localStorage.getItem("seatNumber");

  return (
    <>
      <Navbar />

      <div className="container py-5">

        <div className="ticket-card">

          <h2 className="text-center text-success mb-4">
            🎉 Booking Confirmed
          </h2>

          <h4 className="mb-4">
            E-Ticket
          </h4>

          <div className="row">

            <div className="col-md-6">
              <p><strong>Passenger :</strong> {passengerName}</p>
              <p><strong>Flight :</strong> {airline}</p>
              <p><strong>Flight No :</strong> {flightNumber}</p>
              <p><strong>Seat :</strong> {seatNumber}</p>
            </div>

            <div className="col-md-6">
              <p><strong>From :</strong> {source}</p>
              <p><strong>To :</strong> {destination}</p>
              <p><strong>Date :</strong> {travelDate}</p>
              <p><strong>Booking ID :</strong> BK{bookingId}</p>
            </div>

          </div>

          <hr />

          <div className="text-center mt-4">

            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=BK${bookingId}`}
              alt="QR Code"
            />

            <p className="mt-3">
              Scan this QR Code during boarding.
            </p>

          </div>

          <div className="text-center mt-4">

            <button
              className="btn btn-primary me-3"
              onClick={() => window.print()}
            >
              Download Ticket
            </button>

            <button
              className="btn btn-success"
              onClick={() => navigate("/")}
            >
              Go Home
            </button>

          </div>

        </div>

      </div>

    </>
  );
}

export default TicketConfirmation;