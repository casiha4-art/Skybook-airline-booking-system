import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import SearchResults from "../pages/Searchresults";
import SeatSelection from "../pages/Seatselection";
import PassengerDetails from "../pages/passengerdetails";
import Payment from "../pages/payment";
import TicketConfirmation from "../pages/ticketconfirmation";
import MyBookings from "../pages/mybookings";
import Flights from "../pages/flights";
import Register from "../pages/register";
import Login from "../pages/login";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search-results" element={<SearchResults />} />
        <Route path="/seat-selection" element={<SeatSelection />} />
        <Route path="/passenger-details" element={<PassengerDetails />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/ticket-confirmation" element={<TicketConfirmation />}/>
        <Route path="/booking-history" element={<MyBookings />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;