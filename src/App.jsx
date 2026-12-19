import { useEffect, useState } from "react";

const destination = "https://www.bulktraders.online/";
const oldDomain = "balktraders.site";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="arrow-icon"
    >
      <path
        d="M4.167 10h11.666m0 0-5-5m5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function App() {
  const [secondsLeft, setSecondsLeft] = useState(5);

  useEffect(() => {
    if (secondsLeft === 0) {
      window.location.replace(destination);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setSecondsLeft((seconds) => seconds - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href={destination} aria-label="Bulk Traders home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 28 28" fill="none">
              <path
                d="M4 20.5V8l10 8.5L24 8v12.5M4 8l10-4 10 4"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="brand-name">bulk traders</span>
        </a>
        <span className="topbar-label">A new home for better trading</span>
      </header>

      <section className="announcement" aria-labelledby="page-title">
        <div className="announcement-copy">
          <div className="eyebrow">
            <span className="status-dot" />
            <span>IMPORTANT UPDATE</span>
          </div>

          <p className="domain-change">
            <span>{oldDomain}</span>
            <ArrowIcon />
            <span>bulktraders.online</span>
          </p>

          <h1 id="page-title">
            We’ve moved
            <br />
            <span>to a better place.</span>
          </h1>

          <p className="intro">
            The Bulk Traders you know has a new home. Find us at our new address
            for the same trusted trading experience.
          </p>

          <div className="redirect-action">
            <a className="visit-button" href={destination}>
              Take me to the new site
              <ArrowIcon />
            </a>
            <p className="countdown" aria-live="polite">
              Taking you there automatically in{" "}
              <span>{secondsLeft} {secondsLeft === 1 ? "second" : "seconds"}</span>
            </p>
          </div>

          <div className="trust-note">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="lock-icon"
            >
              <path
                d="M6.25 8.333V5.417a3.75 3.75 0 1 1 7.5 0v2.916M5 8.333h10c.46 0 .833.373.833.834v7.5c0 .46-.373.833-.833.833H5a.833.833 0 0 1-.833-.833v-7.5c0-.46.373-.834.833-.834Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="10" cy="12.5" r="1" fill="currentColor" />
            </svg>
            <span>You’re heading to our official new website</span>
          </div>
        </div>

        <aside className="move-card" aria-label="Our new online address">
          <div className="card-orbit orbit-one" />
          <div className="card-orbit orbit-two" />
          <div className="card-topline">
            <span className="live-pill">
              <span className="status-dot" />
              WE’RE LIVE
            </span>
            <span className="card-index">01 / 01</span>
          </div>

          <div className="illustration" aria-hidden="true">
            <div className="illustration-shadow" />
            <div className="parcel parcel-back">
              <span />
            </div>
            <div className="parcel parcel-front">
              <span />
              <i />
            </div>
            <svg className="sparkle sparkle-one" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2.5 14.5 9.5 21.5 12 14.5 14.5 12 21.5 9.5 14.5 2.5 12 9.5 9.5 12 2.5Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <svg className="sparkle sparkle-two" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2.5 14.5 9.5 21.5 12 14.5 14.5 12 21.5 9.5 14.5 2.5 12 9.5 9.5 12 2.5Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="card-footer">
            <div>
              <span className="card-caption">OUR NEW ADDRESS</span>
              <strong>bulktraders.online</strong>
            </div>
            <span className="external-mark" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none">
                <path
                  d="M6.25 13.75 13.75 6.25m0 0H7.5m6.25 0v6.25"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </aside>
      </section>

      <footer className="page-footer">
        <span>Thank you for trading with us.</span>
        <span className="footer-divider" aria-hidden="true" />
        <span>See you on the other side.</span>
      </footer>
    </main>
  );
}

export default App;
