import { useState } from "react";

function SeatMap() {
  const seats = [
    "A1", "A2", "A3", "A4",
    "B1", "B2", "B3", "B4",
    "C1", "C2", "C3", "C4",
    "D1", "D2", "D3", "D4",
  ];

  const bookedSeats = ["A2", "B3", "C1"];

  // const [selectedSeat, setSelectedSeat] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);

  const passengerCount = Number(localStorage.getItem("passengers")) || 1;

  // const handleSeatClick = (seat) => {
  //   if (bookedSeats.includes(seat)) return;
  //   setSelectedSeat(seat);
  // };
//   const handleSeatClick = (seat) => {
//   if (bookedSeats.includes(seat)) return;

//   setSelectedSeat(seat);

//   localStorage.setItem("selectedSeat", seat);
// };
const handleSeatClick = (seat) => {
  if (bookedSeats.includes(seat)) return;

  if (selectedSeats.includes(seat)) {
    const updatedSeats = selectedSeats.filter((s) => s !== seat);
    setSelectedSeats(updatedSeats);
    localStorage.setItem("selectedSeats", JSON.stringify(updatedSeats));
    return;
  }

  if (selectedSeats.length >= passengerCount) {
    alert(`You can select only ${passengerCount} seat(s).`);
    return;
  }

  const updatedSeats = [...selectedSeats, seat];
  setSelectedSeats(updatedSeats);
  localStorage.setItem("selectedSeats", JSON.stringify(updatedSeats));
};

  return (
    <>
      <div className="seat-map">

        {seats.map((seat) => (
          <button
            key={seat}
            className={`seat
              ${bookedSeats.includes(seat) ? "booked" : ""}
              ${selectedSeats.includes(seat) ? "selected" : ""}`}
            onClick={() => handleSeatClick(seat)}
          >
            {seat}
          </button>
        ))}

      </div>

      <div className="legend mt-4 text-center">
        <span className="available-box"></span> Available
        <span className="booked-box ms-4"></span> Booked
        <span className="selected-box ms-4"></span> Selected
      </div>

      {/* {selectedSeat && (
        <h5 className="text-center mt-4">
          Selected Seat: <span className="text-primary">{selectedSeat}</span>
        </h5>
      )} */}
      {selectedSeats.length > 0 && (
      <h5 className="text-center mt-4">
    Selected Seats :
    <span className="text-primary">
      {selectedSeats.join(", ")}
    </span>
  </h5>
)}
    </>
  );
}

export default SeatMap;