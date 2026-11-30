import Card from "../components/Card";
import Footer from "../components/Footer";
import Header from "../components/Header";



function Destination() {



  return (
    <>
        <Header />
      <section className="hero">
        <div className="hero-text">
          <h1>Explore Our Destinations</h1>
          <p>Find your dream destination and start your adventure today.</p>
        </div>
      </section>

      <section className="card-section">
        <h2 className="card-title">Our Destinations</h2>
        <div className="card-container">
            <div className="destination-grid">
          <Card img="/assets/lalibela.jpg" title="Lalibela" description="Historic rock-hewn churches and spiritual pilgrimage site." />
          <Card img="/assets/danakil.jpg" title="Danakil" description="Unique desert landscapes and geological wonders." />
          <Card img="/assets/semein.jpg" title="Semein mountain" description="Tropical paradise with stunning beaches, temples, and culture." />
          <Card img="/assets/Aksum.jpg" title="Aksum" description="Historic rock-hewn churches and spiritual pilgrimage site." />
          <Card img="/assets/bale.jpg" title="Bale mountain" description="Unique desert landscapes and geological wonders." />
          <Card img="/assets/Gonder.jpg" title="Gonder Castle" description="Tropical paradise with stunning beaches, temples, and culture." />
        </div>
        </div>
      </section>
    
      <Footer />
    </>
  );}

export default Destination;
