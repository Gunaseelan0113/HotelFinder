
import { Link } from 'react-router-dom';

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <span className="about-tag">ABOUT HOTELFINDER</span>
        <h1>Making Every Stay Special</h1>
        <p>
          Discover comfortable stays, explore great locations,
          and find the perfect hotel for your next journey.
        </p>
        <Link to="/" className="about-home-btn">
          Explore Hotels
        </Link>
      </section>

      <section className="about-content">
        <div className="about-heading">
          <h2>Who We Are</h2>
          <p>
            HotelFinder is a hotel discovery platform designed
            to make finding and exploring hotels simple.
          </p>
        </div>

        <div className="about-features">
          <div className="about-feature-card">
            <h3>Easy Discovery</h3>
            <p>Find available hotels and explore their details easily.</p>
          </div>

          <div className="about-feature-card">
            <h3>Hotel Information</h3>
            <p>View hotel descriptions, prices and location details.</p>
          </div>

          <div className="about-feature-card">
            <h3>Simple Management</h3>
            <p>Add, update and manage hotel information conveniently.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
