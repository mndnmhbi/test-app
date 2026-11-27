import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import ProfileCard from "./components/ProfileCard";

// React Root
const el = document.getElementById("root");
const root = createRoot(el);

// Navigation Component
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">☁️ AeroLearn</div>

      <div className="nav-links">
        <a href="#home">خانه</a>
        <a href="#courses">دوره‌ها</a>
        <a href="#about">درباره ما</a>
      </div>
    </nav>
  );
}

// Hero Component
function Hero() {
  return (
    <header className="hero" id="home">
      <div className="hero-content">
        <h1>یادگیری رو شروع کن!</h1>

        <p>مهارت‌های جدید، فرصت‌های جدید</p>

        <span>به دنیای یادگیری و تکنولوژی خوش آمدید.</span>
      </div>

      <div className="hero-icon">
        <img src="/images/hero.png" alt="Learning illustration" />
      </div>
    </header>
  );
}

// Main App Component
export function App() {
  const name = "ماندانا محبی";

  const date = new Date();

  const today = date.toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const time = date.toLocaleTimeString("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className="page">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Student Information */}
      <section className="student-section" id="about">
        <div className="aero-card">
          <div className="card-icon">☁️</div>

          <p className="welcome">سلام! خوش آمدید</p>

          <h1>{name}</h1>

          <div className="divider"></div>

          <p className="lesson">تمرین جلسه اول</p>

          {/* Input Fields */}
          <div className="input-container">
            <div className="input-group">
              <label htmlFor="user-number">شماره دانشجویی</label>

              <input
                type="number"
                id="user-number"
                placeholder="12345"
                min="0"
                max="99999"
                step="1"
              />
            </div>

            <div className="input-group">
              <label htmlFor="user-name">نام و نام خانوادگی</label>

              <input
                type="text"
                id="user-name"
                placeholder="نام خود را وارد کنید"
                maxLength="25"
                autoFocus
              />
            </div>
          </div>

          {/* Date and Time */}
          <div className="date-box">
            <div className="date-item">
              <span>📅</span>
              <p>{today}</p>
            </div>

            <div className="date-item">
              <span>🕒</span>
              <p>{time}</p>
            </div>
          </div>

          <div className="card-footer">React Learning Journey</div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="courses-section" id="courses">
        <div className="section-heading">
          <h2>دوره‌های آموزشی</h2>

          <p>مهارت مورد علاقه خودت رو انتخاب کن</p>
        </div>

        <div className="courses-grid">
          <ProfileCard
            title="JavaScript Fundamentals"
            instructor="jamie@learnhub.dev"
            description="مبانی برنامه‌نویسی جاوااسکریپت"
            image="/images/javascript.jpg"
          />

          <ProfileCard
            title="React Essentials"
            instructor="sara@learnhub.dev"
            description="آموزش مفاهیم پایه React"
            image="/images/react.jpg"
          />

          <ProfileCard
            title="Data Visualization Basics"
            instructor="alex@learnhub.dev"
            description="آشنایی با مصورسازی داده‌ها"
            image="/images/data.jpg"
          />

          <ProfileCard
            title="UX Design Fundamentals"
            instructor="maya@learnhub.dev"
            description="اصول طراحی تجربه کاربری"
            image="/images/ux.jpg"
          />
        </div>

        <div className="courses-footer">
          ✦ One Component, Four Different Props ✦
        </div>
      </section>

      {/* Footer */}
      <footer className="page-footer">
        Designed with React & Frutiger Aero
      </footer>
    </div>
  );
}

// Render App
root.render(
  <StrictMode>
    <App />
  </StrictMode>,
);
