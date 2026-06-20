import "./App.css";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { useState, useEffect, useRef, useMemo } from "react";
import dad1 from "./assets/dad1.jpg";
import dad2 from "./assets/dad2.jpg";
import dad3 from "./assets/dad3.jpg";
import dad4 from "./assets/dad4.jpg";

/* ----------------------------------------------------------------
   Chapters of the story — one frame, one quiet truth, each.
   Replace the "text" lines any time; keep them short and specific.
------------------------------------------------------------------*/
const chapters = [
  {
    image: dad1,
    label: "Chapter I",
    title: "First Steps",
    text: "You were the first hand I ever held, and somehow, still the steadiest.",
  },
  {
    image: dad2,
    label: "Chapter II",
    title: "Quiet Lessons",
    text: "I did not always understand your silence, but I always felt your strength.",
  },
  {
    image: dad3,
    label: "Chapter III",
    title: "Steady Hands",
    text: "Every time I doubted myself, I borrowed your belief in me instead.",
  },
  {
    image: dad4,
    label: "Chapter IV",
    title: "Still My Hero",
    text: "You are still the hero every other hero is quietly measured against.",
  },
];

const virtues = [
  { title: "Patience", text: "You never rushed my becoming." },
  { title: "Strength", text: "You carried more than you ever let show." },
  { title: "Guidance", text: "You let me find my own way, a few steps behind me." },
  { title: "Love", text: "Quiet, constant, and never once in question." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 60, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
  },
};

const photoDevelop = {
  hidden: { opacity: 0, scale: 0.92, filter: "blur(14px)" },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 1.8, ease: [0.16, 1, 0.3, 1] },
  },
};

function App() {
  const introText = "Dear Dad...";
  const [typed, setTyped] = useState("");
  const [started, setStarted] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [musicOn, setMusicOn] = useState(true);
  const audioRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });

  // gentle drifting embers in the background — fixed values so they
  // don't re-shuffle on every render
  const embers = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: (i * 6.3 + 4) % 100,
        delay: (i * 0.7) % 9,
        duration: 16 + (i % 5) * 2.4,
        size: 3 + (i % 3),
      })),
    []
  );

  // typewriter only begins once the gate is opened
  useEffect(() => {
    if (!started) return;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(introText.slice(0, i));
      if (i >= introText.length) clearInterval(id);
    }, 140);
    return () => clearInterval(id);
  }, [started]);

  const handleBegin = () => {
    setStarted(true);
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.32;
      audio.play().catch(() => {
        /* autoplay can still be blocked — the toggle lets them start it manually */
      });
    }
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicOn) {
      audio.pause();
    } else {
      audio.play().catch(() => {});
    }
    setMusicOn((v) => !v);
  };

  return (
    <div className="app">
      {/* background ambience */}
      <div className="grain" />
      <div className="embers">
        {embers.map((e) => (
          <span
            key={e.id}
            className="ember"
            style={{
              left: `${e.left}%`,
              width: e.size,
              height: e.size,
              animationDelay: `${e.delay}s`,
              animationDuration: `${e.duration}s`,
            }}
          />
        ))}
      </div>

      {/* scroll progress, styled as a single taut, glowing string */}
      <motion.div className="progress-thread" style={{ scaleX: progress }} />

      {/* background piano — add your own file at /public/piano.mp3 */}
      <audio ref={audioRef} src="/piano.mp3" loop preload="auto" />

      <button
        className="music-toggle"
        onClick={started ? toggleMusic : handleBegin}
        aria-label={musicOn ? "Pause music" : "Play music"}
      >
        {musicOn ? (
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M9 18V5l12-2v13" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="6" cy="18" r="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="18" cy="16" r="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M9 18V5l12-2v13" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="6" cy="18" r="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="18" cy="16" r="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <line x1="2" y1="2" x2="22" y2="22" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        )}
      </button>

      {/* entrance gate — also satisfies the browser's "needs a click" rule for audio */}
      <AnimatePresence>
        {!started && (
          <motion.div
            className="gate"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.1, ease: "easeInOut" } }}
          >
            <motion.div
              className="gate-inner"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3 }}
            >
              <p className="gate-eyebrow">A small letter, written for you</p>
              <h1 className="gate-title">For My Father</h1>
              <button className="gate-button" onClick={handleBegin}>
                Begin
              </button>
              <p className="gate-note">Best read with the sound on.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- HERO ---------------- */}
      <motion.section
        className="hero"
        initial="hidden"
        animate={started ? "visible" : "hidden"}
        variants={{ hidden: {}, visible: {} }}
      >
        <p className="intro-type">
          {typed}
          <span className="cursor">|</span>
        </p>

        <motion.div
          className="polaroid hero-frame"
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={started ? { opacity: 1, scale: 1, rotate: -2 } : {}}
          transition={{ duration: 1.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src={dad1} alt="Dad" className="polaroid-img" />
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 24 }}
          animate={started ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, delay: 1.6 }}
        >
          Happy Father&rsquo;s Day
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 18 }}
          animate={started ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, delay: 2.1 }}
        >
          To the man who taught me how to stand, and never once let go.
        </motion.p>

        <motion.div
          className="scroll-cue"
          initial={{ opacity: 0 }}
          animate={started ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 3 }}
        >
          <span />
        </motion.div>
      </motion.section>

      {/* ---------------- CHAPTERS ---------------- */}
      <div className="chapters">
        {chapters.map((chapter, index) => (
          <motion.section
            key={chapter.title}
            className={`chapter ${index % 2 === 1 ? "chapter-reverse" : ""}`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            <motion.div
              className="polaroid chapter-photo-wrap"
              variants={photoDevelop}
              style={{ rotate: index % 2 === 0 ? -2 : 2 }}
            >
              <img src={chapter.image} alt="" className="polaroid-img" />
            </motion.div>

            <motion.div className="chapter-text" variants={fadeUp}>
              <span className="chapter-eyebrow">{chapter.label}</span>
              <h2 className="chapter-title">{chapter.title}</h2>
              <p className="chapter-quote">{chapter.text}</p>
            </motion.div>
          </motion.section>
        ))}
      </div>

      {/* ---------------- LETTER ---------------- */}
      <motion.section
        className="letter-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
      >
        <div className="letter-card">
          <p className="letter-salutation">Dear Dad,</p>

          <p>
            <span className="drop-cap">T</span>here are things I have carried in
            silence for years, not because I did not feel them, but because some
            gratitude is too large for ordinary conversation. So today, I want to
            put it into words.
          </p>

          <p>
            Thank you for every sacrifice you made so quietly that I almost did
            not notice, until I was old enough to count the cost.
          </p>

          <p>
            Thank you for standing beside me on the days I doubted everything,
            including myself, and never once making me feel small for it.
          </p>

          <p>
            Your belief in me has always outpaced my own. When I lose my
            footing, I still reach for your voice before my own. When I feel
            weak, your steadiness becomes mine to borrow.
          </p>

          <p>
            I may not say this enough, but I am proud, every single day, to be
            your child.
          </p>

          <p className="letter-closing">Happy Father&rsquo;s Day.</p>

          <p className="letter-signature">
            With all my love,
            <br />
            <span>Reethu</span>
          </p>
        </div>
      </motion.section>

      {/* ---------------- VIRTUES ---------------- */}
      <motion.section
        className="virtues-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
      >
        <span className="section-eyebrow">What You Gave Me</span>
        <h2 className="virtues-title">Four Things I Never Had to Ask For</h2>

        <div className="virtues-grid">
          {virtues.map((v, i) => (
            <motion.div
              key={v.title}
              className="virtue-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.12 }}
            >
              <span className="virtue-mark">{String(i + 1).padStart(2, "0")}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ---------------- HIDDEN NOTE ---------------- */}
      <motion.section
        className="note-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={fadeUp}
      >
        <p className="note-lead">There is one more thing I have never said aloud.</p>

        <button className="note-button" onClick={() => setRevealed(true)}>
          {revealed ? "Read Again" : "Read What I've Never Said"}
        </button>

        <AnimatePresence>
          {revealed && (
            <motion.div
              className="note-card"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <p>
                No matter how old I grow, I will always be the child who once
                held your hand crossing the street.
              </p>
              <p>Thank you for everything you never had to do, and did anyway.</p>
              <p className="note-final">I love you, Dad.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      {/* ---------------- ENDING ---------------- */}
      <motion.section
        className="ending"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={fadeUp}
      >
        <div className="ending-rule" />
        <h2 className="ending-title">Thank You, Dad</h2>
        <p className="ending-lines">
          For every sacrifice.
          <br />
          For every quiet lesson.
          <br />
          For every time you stayed.
          <br />
          For every dream you made room for.
        </p>
        <p className="ending-signature">With all my love, Reethu</p>
      </motion.section>
    </div>
  );
}

export default App;