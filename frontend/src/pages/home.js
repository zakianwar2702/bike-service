import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Home.css";

function Home() {
  return (
    <>
      <Navbar />

      <div className="hero">
        <div className="hero-content">
          <h1>Book Your Bike Service Online</h1>

          <p>
            Fast • Reliable • Affordable
          </p>

          <button className="hero-btn">
            Book Appointment
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Home;
