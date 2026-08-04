import Navbar from "../components/Navbar";
import SeatMap from "../components/SeatMap";
import "../assets/styles/seatselection.css";
import { useNavigate } from "react-router-dom";

function SeatSelection() {
  const navigate = useNavigate();
  return (
    <>
      <Navbar />
      

      <div className="container py-5">

        <h2 className="text-center mb-4">
          Select Your Seat
        </h2>

        <div className="seat-info text-center mb-4">
          <h5>Chennai ✈ Dubai</h5>
          <p>Please choose your preferred seat.</p>
        </div>

        <SeatMap />

        <div className="text-center mt-5">
          {/* <button className="btn btn-primary btn-lg px-5">
            Continue
          </button> */}
          <button
               className="btn btn-primary btn-lg px-5"
               onClick={() => navigate("/passenger-details")}>
  Continue
</button>
        </div>

      </div>
    </>
  );
}

export default SeatSelection;