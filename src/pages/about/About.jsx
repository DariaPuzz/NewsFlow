import React from "react";
import Footer from "../../components/footer/Footer";
import "./About.css";

export default function About() {
  return (
    <>
      <main className="fade-in">
        <div className="container">
          <h2>About the Service</h2>
          <section className="about-blocks">
            <article className="about-block pt-0">
              <div className="block-text">
                <p>
                  <span className="about-brand">NewsFlow</span> collects
                  information from verified sources and presents it in a
                  convenient format. You will always stay updated on the latest
                  events in real time
                </p>
              </div>
              <div className="block-image">
                <img
                  src="/newspaper.png"
                  alt=""
                  role="presentation"
                  loading="lazy"
                />
              </div>
            </article>

            <article className="about-block reverse">
              <div className="block-text">
                <p>
                  Save important materials to favorites, track your reading
                  progress, and return to interesting news at any time
                </p>
              </div>
              <div className="block-image">
                <img
                  src="/puzzle.png"
                  alt=""
                  role="presentation"
                  loading="lazy"
                />
              </div>
            </article>

            <article className="about-block">
              <div className="block-text">
                <p>
                  The intuitive interface and convenient search will help you
                  find the information you need in seconds. The service is built
                  with React and modern technologies
                </p>
              </div>
              <div className="block-image">
                <img
                  src="/search.png"
                  alt=""
                  role="presentation"
                  loading="lazy"
                />
              </div>
            </article>
          </section>

          <section aria-label="Statistics">
            <ul className="stats">
              <li className="stat">
                <span className="stat-value">12 450+</span>
                <span className="stat-label">news articles</span>
              </li>
              <li className="stat">
                <span className="stat-value">50+</span>
                <span className="stat-label">sources</span>
              </li>
              <li className="stat">
                <span className="stat-value">3 200+</span>
                <span className="stat-label">users</span>
              </li>
              <li className="stat">
                <span className="stat-value">24/7</span>
                <span className="stat-label">updates</span>
              </li>
            </ul>
          </section>

          <section aria-label="Features">
            <ul className="features">
              <li className="card feature">
                <p className="desc">
                  News is updated around the clock from verified sources
                </p>
              </li>
              <li className="card feature">
                <p className="desc">
                  Save important news and come back to them later
                </p>
              </li>
              <li className="card feature">
                <p className="desc">
                  Track your reading progress in your personal account
                </p>
              </li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
