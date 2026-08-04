import { useState } from "react";
import FlightContext from "./flightcontext";

function FlightProvider({ children }) {
  const [flightData, setFlightData] = useState({
    tripType: "oneWay",
    from: "",
    to: "",
    departureDate: "",
    returnDate: "",
    passengers: 1,
    travelClass: "Economy",
  });

  const [selectedFlight, setSelectedFlight] = useState(null);

  return (
    <FlightContext.Provider
      value={{
        flightData,
        setFlightData,
        selectedFlight,
        setSelectedFlight,
      }}
    >
      {children}
    </FlightContext.Provider>
  );
}

export default FlightProvider;