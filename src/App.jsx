import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      {/* Header */}
      <header className="header">
        <h1 className="title">🌍 My Travel Blog</h1>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* About Section */}
      <section id="about" className="about">
        <h2>About Me</h2>
        <p>
          Hi, I'm Alex! ✈️ I love exploring new places, meeting people, and
          capturing memories through travel blogging. Join me on my adventures
          around the globe.
        </p>
      </section>

      {/* Blog Section */}
      <section id="blog" className="blog">
        <h2>Latest Blog Posts</h2>
        <div className="blog-posts">
          <div className="post">
            <h3>Exploring Paris</h3>
            <p>A quick look into my favorite spots in the city of lights.</p>
          </div>
          <div className="post">
            <h3>Mountains of Nepal</h3>
            <p>My trek through the Himalayas was truly breathtaking.</p>
          </div>
          <div className="post">
            <h3>Beaches of Bali</h3>
            <p>Relaxing vibes, surfing, and sunsets like nowhere else.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="footer">
        <p>📧 Email: travelblogger@example.com</p>
        <p>
          🌐 Follow me:{" "}
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            Instagram
          </a>{" "}
          |{" "}
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            Twitter
          </a>
        </p>
        <p>&copy; 2025 My Travel Blog</p>
      </footer>
    </div>
  );
}

export default App;
