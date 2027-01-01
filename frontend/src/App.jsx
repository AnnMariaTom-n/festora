
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
fetch(`${import.meta.env.BASE_URL}api/events`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch events');
        }
        return response.json();
      })
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Unable to load events. Please try again.');
        setLoading(false);
      });
  }, []);

  return (
    <div className="app">

      <nav className="navbar">
        <h2 className="logo">FESTORA<span>.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#events">Events</a>
          <a href="#about">About</a>
        </div>

        <a href="#events" className="nav-btn">
          Explore Events
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">

          <p className="tagline">
            ✦ WHERE EVERY MOMENT BECOMES A MEMORY • 2027 EDITION
          </p>

          <h1>
            Feel The <span>Vibe.</span>
            <br />
            Live The <span>Fest.</span>
          </h1>

          <p className="hero-description">
            Discover exciting college events, showcase your
            talents and create unforgettable memories.
            Your campus celebration starts here.
          </p>

          <a href="#events" className="hero-btn">
            Explore Events →
          </a>

        </div>

        <div className="hero-visual">
          <div className="glow"></div>
          <div className="hero-emoji">🎭</div>
          <p>LET THE CELEBRATION BEGIN</p>
        </div>
      </section>

      <section className="events-section" id="events">

        <p className="section-tag">DISCOVER SOMETHING AMAZING</p>

        <h2>Explore Our <span>Events</span></h2>

        <p className="section-description">
          From creativity to competition, find your moment to shine.
        </p>

        {loading && <p>Loading events...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <div className="event-container">
            {events.map((event) => (
              <div className="event-card" key={event.id}>

                <div className="event-icon">
                  {event.category === 'Music' ? '🎵' :
                   event.category === 'Technology' ? '💻' : '🎨'}
                </div>

                <p className="event-category">
                  {event.category}
                </p>

                <h3>{event.name}</h3>

                <p className="event-date">
                  {event.description}
                </p>

                <button className="event-btn">
                  Explore →
                </button>

              </div>
            ))}
          </div>
        )}

      </section>

      <section className="about-section" id="about">
        <p className="section-tag">MORE THAN JUST AN EVENT</p>

        <h2>It's an <span>Experience.</span></h2>

        <p>
          Festora brings campus celebrations together in one place.
          Discover events, explore opportunities and be part of
          something extraordinary.
        </p>
      </section>

      <footer>
        <h2 className="logo">FESTORA<span>.</span></h2>
        <p>Make Memories. Create Moments. Celebrate Together.</p>
        <p className="copyright">
          © 2026 Festora. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;
