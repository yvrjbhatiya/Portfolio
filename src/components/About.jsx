import React from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaGithub } from "react-icons/fa";
import {
  SiRedux,
  SiTailwindcss,
  SiMui,
  SiBootstrap,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostman,
  SiVercel,
} from "react-icons/si";

/* Icons are bundled with the site (no network requests), so they appear instantly. */
const STACK = [
  {
    group: "Frontend",
    items: [
      [FaHtml5, "HTML", "#e34f26"],
      [FaCss3Alt, "CSS", "#1572b8"],
      [FaJs, "JavaScript", "#f7df1e"],
      [FaReact, "React.js", "#61dafb"],
      [SiRedux, "Redux Toolkit", "#764abc"],
      [SiTailwindcss, "Tailwind CSS", "#06b6d4"],
      [SiMui, "Material UI", "#007fff"],
      [SiBootstrap, "Bootstrap", "#7952b3"],
    ],
  },
  {
    group: "Backend",
    items: [
      [FaNodeJs, "Node.js", "#5fa04e"],
      [SiExpress, "Express.js", null],
      [SiMongodb, "MongoDB", "#47a248"],
      [SiMysql, "MySQL", "#4479a1"],
    ],
  },
  {
    group: "Tools",
    items: [
      [FaGitAlt, "Git", "#f05032"],
      [FaGithub, "GitHub", null],
      [SiPostman, "Postman", "#ff6c37"],
      [SiVercel, "Vercel", null],
    ],
  },
];

/* [x, width, colour] segments for each line of "code" */
const CODE = [
  [[92, 56, "a"], [156, 84, "b"]],
  [[108, 40, "c"], [156, 100, "m"]],
  [[108, 76, "b"], [192, 48, "a"], [248, 36, "m"]],
  [[124, 92, "m"], [224, 56, "c"]],
  [[108, 52, "a"], [168, 90, "b"]],
  [[92, 36, "c"], [136, 64, "m"]],
  [[92, 70, "b"], [170, 44, "a"]],
];

const BARS = [22, 34, 26, 40];

const AboutArt = () => (
  <svg
    className="about-art"
    viewBox="0 0 400 440"
    role="img"
    aria-label="Animated illustration of code being written, surrounded by floating tech icons"
  >
    <defs>
      <radialGradient id="aa-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" style={{ stopColor: "var(--accent)", stopOpacity: 0.5 }} />
        <stop offset="100%" style={{ stopColor: "var(--accent)", stopOpacity: 0 }} />
      </radialGradient>
    </defs>

    {/* pulsing glow */}
    <circle className="art-glow" cx="200" cy="220" r="175" fill="url(#aa-glow)" />

    {/* orbit rings with travelling dots */}
    <g className="art-orbit art-orbit-1">
      <circle className="art-ring" cx="200" cy="220" r="170" />
      <circle className="c-b" cx="370" cy="220" r="6" />
    </g>
    <g className="art-orbit art-orbit-2">
      <circle className="art-ring" cx="200" cy="220" r="138" />
      <circle className="c-c" cx="200" cy="82" r="5" />
      <circle className="c-a" cx="200" cy="358" r="4" />
    </g>

    {/* code window */}
    <g className="art-float art-float-1">
      <rect className="art-win" x="70" y="120" width="260" height="200" rx="18" />
      <line className="art-line" x1="70" y1="156" x2="330" y2="156" />
      <circle cx="92" cy="138" r="4.5" fill="#ff5f57" />
      <circle cx="108" cy="138" r="4.5" fill="#febc2e" />
      <circle cx="124" cy="138" r="4.5" fill="#28c840" />
      <text className="art-file" x="226" y="142" textAnchor="middle">
        portfolio.jsx
      </text>

      {CODE.map((row, r) =>
        row.map(([x, w, c], s) => (
          <rect
            key={`${r}-${s}`}
            className={`art-code c-${c}`}
            x={x}
            y={176 + r * 20}
            width={w}
            height="8"
            rx="4"
            style={{ animationDelay: `${r * 0.35 + s * 0.18}s` }}
          />
        ))
      )}
      <rect className="art-cursor c-b" x="218" y="292" width="7" height="14" rx="2" />
    </g>

    {/* floating card: status */}
    <g transform="translate(252 66)">
      <g className="art-float art-float-2">
        <rect className="art-card" width="104" height="44" rx="13" />
        <circle className="art-ping" cx="22" cy="22" r="6" />
        <text className="art-label" x="38" y="27">
          200 OK
        </text>
      </g>
    </g>

    {/* floating card: atom */}
    <g transform="translate(30 62)">
      <g className="art-float art-float-3">
        <rect className="art-card" width="64" height="64" rx="18" />
        <g transform="translate(32 32)">
          <g className="art-spin">
            <ellipse className="art-atom" rx="19" ry="7" />
            <ellipse className="art-atom" rx="19" ry="7" transform="rotate(60)" />
            <ellipse className="art-atom" rx="19" ry="7" transform="rotate(120)" />
            <circle className="c-a" r="3.5" />
          </g>
        </g>
      </g>
    </g>

    {/* floating card: database */}
    <g transform="translate(36 338)">
      <g className="art-float art-float-4">
        <rect className="art-card" width="64" height="64" rx="18" />
        <ellipse className="art-db" cx="32" cy="22" rx="15" ry="6" />
        <path className="art-db" d="M17 22v20c0 3.3 6.7 6 15 6s15-2.7 15-6V22" />
        <path className="art-db" d="M17 32c0 3.3 6.7 6 15 6s15-2.7 15-6" />
      </g>
    </g>

    {/* floating card: growing bars */}
    <g transform="translate(284 340)">
      <g className="art-float art-float-5">
        <rect className="art-card" width="84" height="64" rx="18" />
        {BARS.map((h, i) => (
          <rect
            key={i}
            className={`art-bar ${i % 2 ? "c-a" : "c-b"}`}
            x={14 + i * 16}
            y={52 - h}
            width="10"
            height={h}
            rx="3"
            style={{ animationDelay: `${i * 0.25}s` }}
          />
        ))}
      </g>
    </g>

    {/* sparkles */}
    {[
      [346, 190, 0],
      [52, 232, 0.8],
      [330, 312, 1.6],
    ].map(([x, y, d], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        <path
          className="art-spark c-c"
          d="M0-8 2.4-2.4 8 0 2.4 2.4 0 8-2.4 2.4-8 0-2.4-2.4Z"
          style={{ animationDelay: `${d}s` }}
        />
      </g>
    ))}
  </svg>
);

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-content" data-aos="fade-up" data-aos-duration="900">
        <div className="about-layout">
          <div className="about-left">
            <div className="section-head left">
              <span className="eyebrow">01 / About</span>
              <h2>About Me</h2>
            </div>
            <p className="about-subtitle">
              Hi, I'm Yuvraj, a frontend-focused full-stack developer who builds clean, responsive, and
              user-friendly web applications with React.js, Tailwind CSS, Node.js, and MongoDB. I've built
              e-commerce platforms, real-time chat apps, and live data trackers, and I care about clean
              code and smooth user experiences. When I'm not coding, I enjoy exploring nature, which
              often inspires my design style.
            </p>

            <div className="tech-stack">
              {STACK.map(({ group, items }) => (
                <div className="tech-group" key={group}>
                  <h4>{group}</h4>
                  <ul>
                    {items.map(([Icon, name, color]) => (
                      <li key={name} data-name={name} aria-label={name}>
                        <Icon size={26} color={color || "currentColor"} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="about-right">
            <AboutArt />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;