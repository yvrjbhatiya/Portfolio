import React from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";

const PLANE_A = "M-20 170 C 40 90, 120 130, 200 70 S 340 40, 430 20";
const PLANE_B = "M430 300 C 360 260, 330 330, 260 300 S 100 420, -30 400";
const PLANE_SHAPE = "M14 0 L-10 -8 L-5 0 L-10 8 Z";

/* Inline animated SVG: an envelope that opens, paper planes, a bouncing pin and chat bubbles. */
const ContactArt = () => (
  <svg
    className="about-art contact-art"
    viewBox="0 0 400 440"
    role="img"
    aria-label="Animated illustration of an envelope opening with paper planes, a map pin and chat bubbles"
  >
    <defs>
      <radialGradient id="ca-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" style={{ stopColor: "var(--accent-2)", stopOpacity: 0.45 }} />
        <stop offset="100%" style={{ stopColor: "var(--accent-2)", stopOpacity: 0 }} />
      </radialGradient>
    </defs>

    <circle className="art-glow" cx="200" cy="230" r="175" fill="url(#ca-glow)" />

    <g className="art-orbit art-orbit-1">
      <circle className="art-ring" cx="200" cy="220" r="170" />
      <circle className="c-c" cx="370" cy="220" r="6" />
    </g>
    <g className="art-orbit art-orbit-2">
      <circle className="art-ring" cx="200" cy="220" r="138" />
      <circle className="c-a" cx="200" cy="82" r="5" />
    </g>

    {/* paper plane trails + planes (SMIL motion path) */}
    <path className="art-ring" d={PLANE_A} />
    <path className="art-ring" d={PLANE_B} />
    {[
      [PLANE_A, "0s", "c-b"],
      [PLANE_B, "-3.5s", "c-c"],
    ].map(([path, begin, color]) => (
      <g key={path} opacity="0">
        <path className={color} d={PLANE_SHAPE} />
        <animateMotion dur="7s" begin={begin} repeatCount="indefinite" rotate="auto" path={path} />
        <animate
          attributeName="opacity"
          values="0;1;1;0"
          keyTimes="0;0.1;0.9;1"
          dur="7s"
          begin={begin}
          repeatCount="indefinite"
        />
      </g>
    ))}

    {/* envelope */}
    <g className="art-float art-float-1">
      <rect className="ct-env" x="90" y="240" width="220" height="130" rx="16" />
      <path className="ct-flap" d="M90 240 H310 L200 316 Z" />

      <g className="ct-letter">
        <rect className="ct-paper" x="120" y="325" width="160" height="100" rx="8" />
        <text className="ct-hello" x="136" y="352">
          Hello!
        </text>
        <rect className="ct-ln-a" x="136" y="364" width="96" height="6" rx="3" />
        <rect className="ct-ln-b" x="136" y="378" width="120" height="6" rx="3" />
        <rect className="ct-ln-b" x="136" y="392" width="74" height="6" rx="3" />
      </g>

      <path
        className="ct-env"
        d="M90 240 L200 316 L310 240 V354 Q310 370 294 370 H106 Q90 370 90 354 Z"
      />
    </g>

    {/* map pin */}
    <g transform="translate(72 98)">
      <ellipse className="ct-ripple" cx="0" cy="30" rx="18" ry="6" />
      <g className="ct-bounce">
        <path
          className="c-c"
          d="M0-26C-14-26-22-16-22-6C-22 8 0 26 0 26C0 26 22 8 22-6C22-16 14-26 0-26Z"
        />
        <circle cx="0" cy="-6" r="7" fill="var(--bg-soft)" />
      </g>
    </g>

    {/* typing bubble */}
    <g transform="translate(262 58)">
      <g className="art-float art-float-2">
        <rect className="art-card" width="104" height="44" rx="14" />
        {[34, 52, 70].map((x, i) => (
          <circle
            key={x}
            className="ct-dot c-b"
            cx={x}
            cy="22"
            r="4.5"
            style={{ animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </g>
    </g>

    {/* @ badge */}
    <g transform="translate(36 338)">
      <g className="art-float art-float-4">
        <rect className="art-card" width="64" height="64" rx="18" />
        <text className="ct-at" x="32" y="45" textAnchor="middle">
          @
        </text>
      </g>
    </g>

    {/* reply bubble */}
    <g transform="translate(272 346)">
      <g className="art-float art-float-5">
        <rect className="art-card" width="104" height="44" rx="14" />
        <text className="art-label" x="52" y="27" textAnchor="middle">
          {"Let's talk"}
        </text>
      </g>
    </g>

    {/* sparkles */}
    {[
      [352, 186, 0],
      [48, 250, 0.9],
      [196, 420, 1.7],
    ].map(([x, y, d]) => (
      <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
        <path
          className="art-spark c-c"
          d="M0-8 2.4-2.4 8 0 2.4 2.4 0 8-2.4 2.4-8 0-2.4-2.4Z"
          style={{ animationDelay: `${d}s` }}
        />
      </g>
    ))}
  </svg>
);

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact-content">
        <div className="contact-layout" data-aos="fade-up" data-aos-duration="900">
          <div className="contact-left">
            <div className="section-head left">
              <span className="eyebrow">03 / Contact</span>
              <h2>Contact Me</h2>
              <p>Want to work together? Please feel free to contact me.</p>
            </div>

            <div className="contact-info">
              <div className="contact-item">
                <div className="textIcon">
                  <FaMapMarkerAlt size={18} /> Location
                </div>
                <a href="https://maps.app.goo.gl/idSaitXuHmyvn6S78" target="_blank" rel="noopener noreferrer">
                  Uttarakhand, India
                </a>
              </div>
              <div className="contact-item">
                <div className="textIcon">
                  <IoMdMail size={20} /> Email
                </div>
                <a href="mailto:yuvrajbhatiya57@gmail.com">yuvrajbhatiya57@gmail.com</a>
              </div>
            </div>

            <a href="mailto:yuvrajbhatiya57@gmail.com" className="btn btn-primary">
              Say hello
            </a>
          </div>

          <div className="contact-right">
            <ContactArt />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;