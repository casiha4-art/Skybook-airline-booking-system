import chennai from "../assets/images/destinations/chennai.jpg";
import dubai from "../assets/images/destinations/dubai.jpg";
import singapore from "../assets/images/destinations/singapore.jpg";
import london from "../assets/images/destinations/london.jpg";
function PopularDestinations() {
 const destinations = [
  {
    city: "Chennai",
    image: chennai,
    price: "₹3,499",
  },
  {
    city: "Dubai",
    image: dubai,
    price: "₹18,999",
  },
  {
    city: "Singapore",
    image: singapore,
    price: "₹22,499",
  },
  {
    city: "London",
    image: london,
    price: "₹45,999",
  },
];

  return (
    <section className="container py-5">
      <h2 className="text-center mb-4">Popular Destinations</h2>

      <div className="row">
        {destinations.map((place, index) => (
          <div className="col-md-3 mb-4" key={index}>
            <div className="card destination-card h-100">
              <img
                src={place.image}
                className="card-img-top"
                alt={place.city}
              />
              <div className="card-body text-center">
                <h5>{place.city}</h5>
                <p>Starting from {place.price}</p>
                <button className="btn btn-primary">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularDestinations;