import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/bookings/")
      .then((response) => {
        setBookings(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <h2 className="mb-4 text-center">My Bookings</h2>

        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Booking ID</th>
              <th>Passenger</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Seat</th>
              <th>Passengers</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td>BK{booking.id}</td>
                <td>{booking.passenger_name}</td>
                <td>{booking.email}</td>
                <td>{booking.phone}</td>
                <td>{booking.seat_number}</td>
                <td>{booking.passengers}</td>
                <td>{booking.payment_status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Footer />
    </>
  );
}


export default MyBookings;