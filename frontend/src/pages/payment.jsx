import { useState } from "react";
import axios from "axios";
import Navbar from "../components/navbar";
import "../assets/styles/payment.css";
import { useNavigate } from "react-router-dom";

function Payment() {
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [paymentValue, setPaymentValue] = useState("");

  const handlePayment = async () => {
    try {
      const bookingId = localStorage.getItem("bookingId");

      if (!bookingId) {
        alert("Booking not found.");
        return;
      }

      await axios.post("http://127.0.0.1:8000/api/payments/", {
        booking: bookingId,
        amount: 18999,
        payment_method: paymentMethod,
        payment_status: "Paid",
      });

      alert("Payment Successful!");
      navigate("/ticket-confirmation");
    } catch (error) {
      console.log(error);
      alert("Payment Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container py-5">

        <div className="payment-card">

          <h2 className="text-center mb-4">
            Payment
          </h2>

          <div className="mb-4">
            <h4>Total Fare</h4>
            <h2 className="text-primary">₹18,999</h2>
          </div>

          <div className="mb-3">
            <label className="form-label">
              Select Payment Method
            </label>

            <select
              className="form-select"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option>UPI</option>
              <option>Credit Card</option>
              <option>Debit Card</option>
              <option>Net Banking</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">
              Card Number / UPI ID
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter Card Number or UPI ID"
              value={paymentValue}
              onChange={(e) => setPaymentValue(e.target.value)}
            />
          </div>

          <div className="text-center mt-4">
            <button
              className="btn btn-success btn-lg px-5"
              onClick={handlePayment}
            >
              Pay Now
            </button>
          </div>

        </div>

      </div>
    </>
  );
}

export default Payment;