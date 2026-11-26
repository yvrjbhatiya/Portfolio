import React, { useEffect, useState } from "react";
import { FaLinkedin, FaGithub, FaDownload, FaArrowRight } from "react-icons/fa";

const PHRASES = [
  "Pixel perfectionist with a backend brain.",
  "Making ugly websites question their existence.",
  "I make things pretty AND functional.",
  "A little design obsession, a lot of logic.",
  "Connecting pretty pixels to serious business.",
  "Fixing bugs I probably created myself.",
];

const useTyped = (phrases) => {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = phrases[i];
    const done = !deleting && text === full;
    const empty = deleting && text === "";
    const delay = done ? 1600 : empty ? 300 : deleting ? 35 : 70;

    const t = setTimeout(() => {
      if (done) setDeleting(true);
      else if (empty) {
        setDeleting(false);
        setI((i + 1) % phrases.length);
      } else {
        setText(full.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, phrases]);

  return text;
};

const Home = () => {
  const typed = useTyped(PHRASES);

  return (
    <section className="home" id="home">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      <div className="grid-bg" />

      <div className="home-container">
        <div className="home-text">
          <span className="badge hero-rise" style={{ "--d": "0ms" }}>
            <i /> Open to opportunities
          </span>

          <h1 className="hero-rise" style={{ "--d": "100ms" }}>
            Full-Stack
            <br />
            <span className="grad-text">Developer</span>
          </h1>

          <p
            className="typed-line hero-rise"
            style={{ "--d": "220ms", fontStyle: "italic", fontSize: "2rem" }}
          >
            <span className="typed">{typed}</span>
            <b className="caret" />
          </p>

          <p className="home-sub hero-rise" style={{ "--d": "320ms" }}>
            Turning ideas into responsive, real-world web applications, from the
            UI to the database.
          </p>

          <div className="home-cta hero-rise" style={{ "--d": "420ms" }}>
            <a href="#project" className="btn btn-primary">
              View my work <FaArrowRight size={13} />
            </a>

            <a
              href="https://drive.google.com/file/d/14nucyj4SmYJX6yS0usjVvbUxNsBNqILO/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <FaDownload size={13} /> Resume
            </a>
          </div>

          <div className="home-socials hero-rise" style={{ "--d": "520ms" }}>
            <a
              href="https://www.linkedin.com/in/yvrjbhatiya/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={22} />
            </a>
            <a
              href="https://github.com/yvrjbhatiya"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={22} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
