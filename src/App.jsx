import { useEffect, useState } from "react";
import surprises from "./surprises";
import "./App.css";

const START_DATE = new Date("2026-08-11T00:00:00");
const TARGET_DATE = new Date("2026-11-19T00:00:00");

function getTimeLeft() {
  const difference = TARGET_DATE.getTime() - Date.now();

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    days: Math.floor(
      difference / (1000 * 60 * 60 * 24)
    ),
    hours: Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    ),
    minutes: Math.floor(
      (difference / (1000 * 60)) % 60
    ),
    seconds: Math.floor(
      (difference / 1000) % 60
    ),
  };
}

/*
  Returns the surprise number for today's date.

  Aug 11  -> Day 1
  Aug 12  -> Day 2
  ...
  Nov 18  -> Day 100
*/
function getTodayNumber() {
  const now = new Date();

  const today = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  const start = new Date(
    START_DATE.getFullYear(),
    START_DATE.getMonth(),
    START_DATE.getDate()
  );

  const difference =
    today.getTime() - start.getTime();

  return (
    Math.floor(
      difference / (1000 * 60 * 60 * 24)
    ) + 1
  );
}

function App() {
  const [timeLeft, setTimeLeft] =
    useState(getTimeLeft);

  const [surprise, setSurprise] =
    useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  /*
    Opens ONLY today's message.
    No random selection.
  */
  const openTodaySurprise = () => {
    const todayNumber = getTodayNumber();

    const todaySurprise = surprises.find(
      (item) => item.day === todayNumber
    );

    if (todaySurprise) {
      setSurprise(todaySurprise);
    }
  };

  const closeSurprise = () => {
    setSurprise(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /*
    -----------------------------
    SURPRISE PAGE
    -----------------------------
  */

  if (surprise) {
    return (
      <div className="surprise-screen">

        {/* Floating hearts */}

        <div className="floating-heart heart-1">
          ♥
        </div>

        <div className="floating-heart heart-2">
          ♥
        </div>

        <div className="floating-heart heart-3">
          ♥
        </div>

        <div className="floating-heart heart-4">
          ♥
        </div>

        <div className="surprise-content">

          <div className="surprise-top-icon">
            ✨
          </div>

          <p className="surprise-small-text">
            A LITTLE SOMETHING FOR YOU
          </p>

          <div className="surprise-number">
            DAY {surprise.day}
          </div>

          <div className="surprise-emoji">
            {surprise.emoji}
          </div>

          <h1 className="surprise-title">
            {surprise.title}
          </h1>

          <div className="message-card">

            <div className="quote">
              “
            </div>

            <p>
              {surprise.message}
            </p>

            <div className="card-heart">
              ♥
            </div>

          </div>

          <p className="made-for-you">
            Just a little something to make you smile ❤️
          </p>

          <div className="surprise-actions">

            <button
              className="primary-button"
              onClick={closeSurprise}
            >
              ❤️ Keep This Smile
            </button>

          </div>

        </div>
      </div>
    );
  }

  /*
    -----------------------------
    HOME PAGE
    -----------------------------
  */

  const todayNumber = getTodayNumber();

  const hasTodaySurprise =
    todayNumber >= 1 &&
    todayNumber <= surprises.length;

  return (
    <div className="app">

      <div className="background-glow glow-one"></div>
      <div className="background-glow glow-two"></div>

      <div className="home-content">

        {/* Header */}

        <p className="eyebrow">
          ✨ A LITTLE SOMETHING FOR YOU ✨
        </p>

        <h1 className="main-title">
          Hey, Shreemahal
          <span>❤️</span>
        </h1>

        <p className="subtitle">
          There's something I wanted to do
          <br />
          for the days leading up to
          <br />
          <strong>
            19 November 2026.
          </strong>
        </p>

        {/* Countdown */}

        <div className="countdown">

          <div className="time-box">
            <strong>
              {String(timeLeft.days).padStart(
                3,
                "0"
              )}
            </strong>

            <span>
              DAYS
            </span>
          </div>

          <div className="colon">
            :
          </div>

          <div className="time-box">
            <strong>
              {String(timeLeft.hours).padStart(
                2,
                "0"
              )}
            </strong>

            <span>
              HOURS
            </span>
          </div>

          <div className="colon">
            :
          </div>

          <div className="time-box">
            <strong>
              {String(timeLeft.minutes).padStart(
                2,
                "0"
              )}
            </strong>

            <span>
              MINUTES
            </span>
          </div>

          <div className="colon">
            :
          </div>

          <div className="time-box">
            <strong>
              {String(timeLeft.seconds).padStart(
                2,
                "0"
              )}
            </strong>

            <span>
              SECONDS
            </span>
          </div>

        </div>

        <div className="date">
          19 • NOVEMBER • 2026
        </div>

        {/* Divider */}

        <div className="divider">

          <span></span>

          <b>
            ♥
          </b>

          <span></span>

        </div>

        {/* Today's surprise */}

        <div className="gift-area">

          <div className="gift">
            🎁
          </div>

          <h2>
            A little surprise for you
          </h2>

          <p>
            Come back every day.
            <br />
            There's something waiting for you.
          </p>

          {hasTodaySurprise ? (
            <>
              <button
                className="surprise-button"
                onClick={openTodaySurprise}
              >
                <span>
                  ✨
                </span>

                Open Today's Surprise

                <span>
                  ❤️
                </span>
              </button>

              <p className="hint">
                Today's surprise is just for today. 💕
              </p>
            </>
          ) : (
            <div className="special-message">
              <div className="special-icon">
                💖
              </div>

              <h3>
                The special day is here!
              </h3>

              <p>
                19 November 2026
              </p>
            </div>
          )}

        </div>

        <footer>
          Made with a little ❤️ just for you.
        </footer>

      </div>
    </div>
  );
}

export default App;