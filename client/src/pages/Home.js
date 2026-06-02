import { useState } from "react";
import axios from "axios";
import "./Home.css";

function Home() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/forms/submit",
        form
      );

      alert(res.data.message);

      setForm({
        name: "",
        email: "",
        message: ""
      });

    } catch (error) {

      alert("Something went wrong");

    }
  };

  return (
    <div>

      <nav className="navbar">
        <h2>She Can Foundation</h2>

        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#mission">Mission</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="/login">Admin</a></li>
        </ul>
      </nav>

      <section className="hero">

        <div className="hero-content">

          <h1>
            Empowering Women For A Better Future
          </h1>

          <p>
            Creating opportunities through
            education, awareness and support.
          </p>

        </div>

      </section>
     

      <section id="about" className="section">

        <h2>About Us</h2>

        <p>
          She Can Foundation is an NGO working
          towards empowering women through
          education, awareness and community
          development initiatives.
        </p>

      </section>
      <section id="mission" className="cards">

        <div className="card">
          <h3>Mission</h3>
          <p>
            Empower women with skills,
            confidence and opportunities.
          </p>
        </div>

        <div className="card">
          <h3>Vision</h3>
          <p>
            Build a society where every woman
            can achieve her full potential.
          </p>
        </div>

        <div className="card">
          <h3>Support</h3>
          <p>
            Provide resources and guidance
            for personal growth.
          </p>
        </div>

      </section>
       <section id="gallery" className="gallery">
  <h2>Our Activities</h2>

  <div className="gallery-grid">

    <img
      src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1284,fit=crop/Aq2NJ23MzBH2rx2j/1-AR0eoOKWL4sXJRgY.png"
      alt="activity"
    />

    <img
      src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=761,fit=crop/Aq2NJ23MzBH2rx2j/copy-of-brown-simple-happy-birthday-poster-Yg27zMJrD9tBN5zQ.png"
      alt="activity"
    />

    <img
      src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1136,fit=crop/Aq2NJ23MzBH2rx2j/untitled-design-6-YKbP4nXvKOuzqRbO.png"
      alt="activity"
    />

  </div>

</section>
      <section className="testimonials">

  <h2>What People Say</h2>

  <div className="testimonial-grid">

    <div className="testimonial">
      <p>
        "An inspiring initiative working towards
        empowering women and communities."
      </p>
      <h4>- Volunteer</h4>
    </div>

    <div className="testimonial">
      <p>
        "Great platform for students and social
        contributors to make a positive impact."
      </p>
      <h4>- Community Member</h4>
    </div>

    <div className="testimonial">
      <p>
        "Meaningful programs and awareness
        campaigns that create change."
      </p>
      <h4>- Supporter</h4>
    </div>

  </div>

</section>
      <section id="contact" className="contact">

        <div className="form-box">

          <h2>Contact Us</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Message"
              value={form.message}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Submit
            </button>

          </form>
        
        </div>

      </section>




    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">

          <h2>She Can Foundation</h2>

          <p>
            Empowering women through education,
            awareness, support and community
            development initiatives.
          </p>

        </div>

        <div className="footer-links">

          <h3>Quick Links</h3>

          <a href="#about">About</a>
          <a href="#mission">Mission</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>

        </div>

        <div className="footer-contact">

          <h3>Contact</h3>

          <p>📧 president@shecanfoundation.org</p>
          <p>📍 India</p>

        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 She Can Foundation.
        All Rights Reserved.
      </p>

    </footer>





    </div>
  );
}

export default Home;