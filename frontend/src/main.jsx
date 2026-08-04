import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import FlightProvider from "./context/flightprovider";
import "bootstrap/dist/css/bootstrap.min.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <FlightProvider>
      <App />
    </FlightProvider>
  </React.StrictMode>
);