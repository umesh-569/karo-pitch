import "./App.css";

function App() {
  return (
    <div className="container">
      {/* HERO SECTION */}

      <section className="hero">
        <h1>Pitch Your Startup to India's Top Investors</h1>

        <p>
          Karo Pitch is a platform where founders from across India can pitch
          their startups directly to investors and raise funding.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">Apply to Pitch</button>
          <button className="btn-secondary">Explore Startups</button>
        </div>
      </section>

      {/* ABOUT */}

      <section className="about">
        <h2>About Karo Pitch</h2>

        <p>
          Karo Pitch connects startup founders with investors through curated
          pitch events. Many founders build great businesses but struggle to
          access investors and mentorship. Karo Pitch helps bridge this gap.
        </p>
      </section>

      {/* HOW IT WORKS */}

      <section className="steps">
        <h2>How It Works</h2>

        <div className="step-grid hover">
          <div className="card">
            <h3>1. Apply</h3>
            <p>Submit your startup pitch deck.</p>
          </div>

          <div className="card">
            <h3>2. Shortlist</h3>
            <p>Get shortlisted by KaroStartup.</p>
          </div>

          <div className="card">
            <h3>3. Pitch</h3>
            <p>Pitch your startup to investors.</p>
          </div>

          <div className="card">
            <h3>4. Raise Funding</h3>
            <p>Secure funding and grow your business.</p>
          </div>
        </div>
      </section>

      {/* WHO CAN APPLY */}

      <section className="categories">
        <h2>Who Can Apply</h2>

        <div className="category-grid hover">
          <div className="card">D2C Brands</div>
          <div className="card">Consumer Startups</div>
          <div className="card">MSMEs</div>
          <div className="card">SaaS Startups</div>
          <div className="card">Manufacturing</div>
          <div className="card">Bharat Startups</div>
        </div>
      </section>

      {/* INVESTORS */}

      <section className="investors">
        <h2>Meet Investors Looking for the Next Big Startup</h2>

        <p>
          Angel investors, VCs and ecosystem partners will attend Karo Pitch to
          discover promising startups.
        </p>
      </section>

      {/* FEATURED STARTUPS */}

      <section className="startups">
        <h2>Featured Startups</h2>

        <div className="startup-grid hover">
          <div className="card">
            <h3>GreenCart</h3>
            <p>D2C Startup</p>
            <span>Eco-friendly grocery delivery.</span>
          </div>

          <div className="card">
            <h3>SkillSpark</h3>
            <p>EdTech</p>
            <span>Skill training platform.</span>
          </div>

          <div className="card">
            <h3>AgroNext</h3>
            <p>AgriTech</p>
            <span>Smart farming solutions.</span>
          </div>
        </div>
      </section>

      {/* ABOUT KAROSTARTUP */}

      <section className="karostartup">
        <h2>About KaroStartup</h2>

        <p>
          KaroStartup is one of India's largest startup storytelling platforms
          sharing thousands of founder journeys and inspiring entrepreneurs
          across the country.
        </p>
      </section>

      {/* CTA */}

      <section className="cta">
        <h2>Ready to Pitch Your Startup?</h2>

        <div className="hero-buttons">
          <button className="btn-primary">Apply Now</button>
          <button className="btn-secondary">Partner With Us</button>
        </div>
      </section>
    </div>
  );
}

export default App;
