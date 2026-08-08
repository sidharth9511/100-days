import { useEffect, useState } from "react";
import "./App.css";
import messages from "./surprises";

const START_DATE = new Date("2026-08-08T00:00:00");
const NOV_18 = new Date("2026-11-18T00:00:00");
const NOV_19 = new Date("2026-11-19T00:00:00");

const DAY_MS = 1000 * 60 * 60 * 24;


/*
=====================================================
DATE HELPERS
=====================================================
*/

function getDateOnly(date) {
  const d = new Date(date);

  d.setHours(0, 0, 0, 0);

  return d;
}


/*
=====================================================
DAY NUMBER

Aug 8  = Day 1
Aug 9  = Day 2
...
Nov 18 = Day 103
Nov 19 = Day 104
=====================================================
*/

function getDayNumber() {

  const today = getDateOnly(new Date());
  const start = getDateOnly(START_DATE);

  return (
    Math.floor(
      (today - start) / DAY_MS
    ) + 1
  );

}


/*
=====================================================
COUNTDOWN

Counts down to Nov 19, 2026.

The countdown updates every second.
=====================================================
*/

function getCountdown() {

  const now = new Date();

  const target = NOV_19;

  const difference =
    target.getTime() - now.getTime();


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
      difference / DAY_MS
    ),

    hours: Math.floor(
      (difference % DAY_MS) /
        (1000 * 60 * 60)
    ),

    minutes: Math.floor(
      (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    ),

    seconds: Math.floor(
      (difference % (1000 * 60)) /
        1000
    ),

  };

}


/*
=====================================================
APP
=====================================================
*/

function App() {

  const [countdown, setCountdown] =
    useState(getCountdown());

  const [dayNumber, setDayNumber] =
    useState(getDayNumber());

  const [showMessage, setShowMessage] =
    useState(
      window.location.hash === "#message"
    );


  /*
  ===================================================
  UPDATE EVERY SECOND
  ===================================================
  */

  useEffect(() => {

    const timer = setInterval(() => {

      setCountdown(getCountdown());

      setDayNumber(getDayNumber());

    }, 1000);


    return () => {

      clearInterval(timer);

    };

  }, []);


  /*
  ===================================================
  HASH / BACK BUTTON
  ===================================================
  */

  useEffect(() => {

    const handleHashChange = () => {

      setShowMessage(
        window.location.hash === "#message"
      );

    };


    window.addEventListener(
      "hashchange",
      handleHashChange
    );


    return () => {

      window.removeEventListener(
        "hashchange",
        handleHashChange
      );

    };

  }, []);


  /*
  ===================================================
  OPEN MESSAGE
  ===================================================
  */

  function openMessage() {

    window.location.hash = "message";

    setShowMessage(true);

  }


  /*
  ===================================================
  CLOSE MESSAGE
  ===================================================
  */

  function closeMessage() {

    if (
      window.location.hash === "#message"
    ) {

      window.history.back();

    } else {

      setShowMessage(false);

    }

  }


  /*
  ===================================================
  DATE CHECKS
  ===================================================
  */

  const today =
    getDateOnly(new Date());

  const nov18 =
    getDateOnly(NOV_18);

  const nov19 =
    getDateOnly(NOV_19);

  const startDate =
    getDateOnly(START_DATE);


  const isNovember18 =
    today.getTime() ===
    nov18.getTime();


  const isNovember19 =
    today.getTime() ===
    nov19.getTime();


  const isBeforeStart =
    today < startDate;


  /*
  ===================================================
  NORMAL DAILY MESSAGE

  surprises.js contains Day 1 - Day 102.
  ===================================================
  */

  const todayMessage =
    dayNumber >= 1 &&
    dayNumber <= 102 &&
    dayNumber <= messages.length
      ? messages[dayNumber - 1]
      : null;


  /*
  ===================================================
  DAY 103
  NOVEMBER 18
  ===================================================
  */

  if (
    isNovember18 &&
    showMessage
  ) {

    return (

      <div className="app special-surprise-page">

        <div className="special-surprise-container">


          <button
            className="special-back-button"
            onClick={closeMessage}
          >
            ← Back
          </button>


          <div className="tomorrow-card">


            <div className="tomorrow-sparkles">
              ✨ 💗 ✨
            </div>


            <div className="tomorrow-icon">
              💍
            </div>


            <div className="tomorrow-label">
              DAY 103 · NOVEMBER 18
            </div>


            <h1>

              One more sleep

              <span>
                until our special day
              </span>

            </h1>


            <div className="special-divider">

              <span></span>

              ♥

              <span></span>

            </div>


            <p className="tomorrow-message">

              My beb,

              <br />
              <br />

              Just one more sleep. ❤️

              <br />
              <br />

              We've spent all these days
              counting down to this moment,
              and somehow tomorrow is finally
              here.

              <br />
              <br />

              I'm really happy that
              <strong>
                {" "}it's you.
              </strong>

              <br />
              <br />

              So tonight, sleep peacefully,
              smile a little, and let tomorrow
              come.

              <br />
              <br />

              Because tomorrow,
              <strong>
                {" "}our next chapter begins. ❤️
              </strong>

            </p>


            <div className="tomorrow-signature">

              With love,

              <br />

              <strong>
                your beb ❤️
              </strong>

            </div>


            <button
              className="tomorrow-close-button"
              onClick={closeMessage}
            >
              Keep this little message ❤️
            </button>


          </div>

        </div>

      </div>

    );

  }


  /*
  ===================================================
  DAY 104 HOME
  NOVEMBER 19
  ===================================================
  */

  if (
    isNovember19 &&
    !showMessage
  ) {

    return (

      <div className="app engagement-page">

        <div className="engagement-content">


          <div className="engagement-sparkles">
            ✨ 💕 ✨
          </div>


          <div className="ring-animation">
            💍
          </div>


          <p className="engagement-small">
            DAY 104 · 19 · NOVEMBER · 2026
          </p>


          <h1>

            TODAY

            <span>
              IS OUR DAY
            </span>

          </h1>


          <div className="engagement-divider">

            <span></span>

            ❤️

            <span></span>

          </div>


          <p className="engagement-message">

            Shreemahal,

            <br />
            <br />

            Today isn't another countdown.

            <br />

            Today is the day we've been
            waiting for.

            <br />
            <br />

            All those little messages,
            smiles, and days of waiting
            brought us here.

            <br />
            <br />

            And I have one last little
            message especially for you.

          </p>


          <button
            className="special-open-button"
            onClick={openMessage}
          >
            💌 Read Your Message
          </button>


          <div className="names-reveal">

            <span>
              Sidharth
            </span>

            <b>
              ♥
            </b>

            <span>
              Shreemahal
            </span>

          </div>


          <p className="forever-text">

            Sivagama Sundari,

            <br />

            welcome to our next chapter.

          </p>


          <div className="forever">
            Forever starts here. 💍❤️
          </div>


        </div>

      </div>

    );

  }


  /*
  ===================================================
  DAY 104 MESSAGE
  NOVEMBER 19
  ===================================================
  */

  if (
    isNovember19 &&
    showMessage
  ) {

    return (

      <div className="app special-surprise-page">

        <div className="special-surprise-container">


          <button
            className="special-back-button"
            onClick={closeMessage}
          >
            ← Back
          </button>


          <div className="tomorrow-card">


            <div className="tomorrow-sparkles">
              ✨ ❤️ ✨
            </div>


            <div className="tomorrow-icon">
              💍
            </div>


            <div className="tomorrow-label">
              DAY 104 · OUR SPECIAL DAY
            </div>


            <h1>

              Today is

              <span>
                our day ❤️
              </span>

            </h1>


            <div className="special-divider">

              <span></span>

              ♥

              <span></span>

            </div>


            <p className="tomorrow-message">

              My beb,

              <br />
              <br />

              We finally made it. ❤️

              <br />
              <br />

              No more counting down the days.
              No more wondering how many
              days are left.

              <br />
              <br />

              Today, we get to start making
              those memories we've been
              waiting for.

              <br />
              <br />

              Shreemahal, I'm genuinely happy
              that it's you.

              <br />
              <br />

              I hope we fill this next chapter
              with silly laughs, little fights,
              random moments, countless smiles,
              and a whole lot of love.

              <br />
              <br />

              This isn't the end of our
              countdown.

              <br />
              <br />

              <strong>
                This is the beginning of
                our story. ❤️
              </strong>

            </p>


            <div className="tomorrow-signature">

              Always,

              <br />

              <strong>
                your beb ❤️
              </strong>

            </div>


            <button
              className="tomorrow-close-button"
              onClick={closeMessage}
            >
              ❤️ Keep this message
            </button>


          </div>

        </div>

      </div>

    );

  }


  /*
  ===================================================
  NORMAL MESSAGE PAGE
  DAY 1 - DAY 102
  ===================================================
  */

  if (
    showMessage &&
    todayMessage
  ) {

    return (

      <div className="app surprise-page">

        <div className="surprise-container">


          <div className="surprise-top">

            <button
              className="back-button"
              onClick={closeMessage}
            >
              ← Back
            </button>

          </div>


          <div className="surprise-card">


            <div className="sparkles">
              ✨ 💗 ✨
            </div>


            <div className="day-label">
              DAY {dayNumber}
            </div>


            <div className="big-heart">
              💌
            </div>


            <h1 className="surprise-title">
              {todayMessage.title}
            </h1>


            <div className="heart-divider">

              <span></span>

              ♥

              <span></span>

            </div>


            <p className="surprise-message">
              {todayMessage.message}
            </p>


            <div className="surprise-footer">
              Made especially for my beb ❤️
            </div>


            <button
              className="back-home-button"
              onClick={closeMessage}
            >
              Back to today's page
            </button>


          </div>

        </div>

      </div>

    );

  }


  /*
  ===================================================
  HOME PAGE
  ===================================================
  */

  return (

    <div className="app">

      <main className="home-container">


        {/* HERO */}

        <section className="hero">


          <div className="small-hearts">
            💕 ✨ 💗 ✨ 💕
          </div>


          <p className="eyebrow">
            A LITTLE SOMETHING FOR YOU
          </p>


          <h1>

            100 Days

            <span>
              Until Our Special Day
            </span>

          </h1>


          <p className="subtitle">

            One little message.

            <br />

            Every single day. ❤️

          </p>


        </section>


        {/* COUNTDOWN */}

        <section className="countdown-section">


          <div className="countdown">


            <div className="time-box">

              <strong>
                {String(
                  countdown.days
                ).padStart(2, "0")}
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
                {String(
                  countdown.hours
                ).padStart(2, "0")}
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
                {String(
                  countdown.minutes
                ).padStart(2, "0")}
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
                {String(
                  countdown.seconds
                ).padStart(2, "0")}
              </strong>

              <span>
                SECONDS
              </span>

            </div>


          </div>


          <p className="target-date">
            19 · NOVEMBER · 2026
          </p>


        </section>


        {/* DIVIDER */}

        <div className="divider">

          <span></span>

          <b>
            ♥
          </b>

          <span></span>

        </div>


        {/* NOVEMBER 18 */}

        {isNovember18 && (

          <section
            className={
              "daily-section " +
              "special-home-section"
            }
          >


            <div className="special-home-icon">
              💍
            </div>


            <div className="special-home-badge">
              ONE MORE SLEEP
            </div>


            <h2>
              Tomorrow is our special day
            </h2>


            <p className="daily-description">

              My beb, you've made it this far.

              <br />

              There's something special waiting
              for you today. ❤️

            </p>


            <button
              className="special-open-button"
              onClick={openMessage}
            >
              ✨ Read Your Special Message
            </button>


          </section>

        )}


        {/* NORMAL DAYS */}

        {!isNovember18 &&
          !isNovember19 &&
          !isBeforeStart &&
          todayMessage && (

            <section className="daily-section">


              <div className="gift-animation">
                💌
              </div>


              <h2>
                A little message for you
              </h2>


              <p className="daily-description">

                Something small.

                <br />

                Just to make you smile today. ❤️

              </p>


              <div className="today-badge">
                TODAY'S LITTLE MESSAGE
              </div>


              <button
                className="surprise-button"
                onClick={openMessage}
              >

                💌

                <span>
                  Read Today's Message
                </span>

                ❤️

              </button>


              <p className="button-hint">
                You can read it whenever you want.
              </p>


            </section>

          )}


        {/* BEFORE START */}

        {isBeforeStart && (

          <section className="daily-section">


            <div className="gift-animation">
              💌
            </div>


            <h2>
              Something special is coming
            </h2>


            <p className="daily-description">

              Come back on August 8.

              <br />

              Your first little message will
              be waiting. ❤️

            </p>


          </section>

        )}


        {/* FOOTER */}

        <section className="bottom-message">


          <div className="mini-heart">
            💗
          </div>


          <p>

            One day at a time.

            <br />

            One little smile at a time.

          </p>


          <div className="names">

            For{" "}

            <strong>
              Shreemahal
            </strong>

            {" "}❤️

          </div>


          <div className="footer-line">

            Made with a little love,
            just for you.

          </div>


        </section>


      </main>

    </div>

  );

}

export default App;