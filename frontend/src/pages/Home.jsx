import { Link } from "react-router-dom";
import Card from "../components/Card";
import Footer from "../components/Footer";
import Header from "../components/Header";

function Home() {
  return (
    <>
      <Header />
      <section className="hero">
        <div className="hero-text">
          <h1>Explore Ethiopia</h1>
          <p>Your journey starts here</p>
          <Link to="/destination">
            <button className="btn">View Destinations</button>
          </Link>
        </div>
      </section>

      <section className="about-section">
        <h2>Why Travel With Us?</h2>
        <p>We provide the best travel experiences with trusted guides, comfortable accommodations, and 24/7 support. Your adventure is our priority.
            We offer carefully crafted travel experiences with expert local guides, comfortable accommodations, and full support from start to finish. Your journey is planned with care, safety, and unforgettable memories in mind.
        </p>
      </section>

      <section className="card-section">
        <h2 className="card-title">Popular Destinations</h2>
        <div className="card-container">
          <Card img="/assets/lalibela.jpg" title="Lalibela" description="Historic rock-hewn churches and spiritual pilgrimage site." />
          <Card img="/assets/danakil.jpg" title="Danakil" description="Unique desert landscapes and geological wonders." />
          <Card img="/assets/semein.jpg" title="Semein mountain" description="Tropical paradise with stunning beaches, temples, and culture." />
        </div>
      </section>

      <section className="testimonial-section">
        <h2 className="testimonial-title">What Our Clients Say</h2>
        <div className="testimonial-card">
          <img src="/assets/client1.jpg" alt="Client 1" className="testimonial-img" />
          <div className="testimonial-content">
            <p>"Amazing service! Everything was smooth and perfect."</p>
          </div>
        </div>
        <div className="testimonial-card">
          <img src="/assets/client2.jpg" alt="Client 2" className="testimonial-img" />
          <div className="testimonial-content">
            <p>"The guides were knowledgeable and very friendly."</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;
