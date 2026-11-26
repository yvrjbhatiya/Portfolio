import shopsee from "../img/shopsee.webp";
import edumart from "../img/edumart.webp";
import whisper from "../img/whisper.webp";
import plannix from "../img/plannix.webp";

const projects = [
  {
    id: "shopsee",
    title: "Shopsee",
    description:
      "An e-commerce store that uses local storage to keep your cart and favourites, with a responsive design that makes product selection smooth on any screen.",
    tech: ["React", "Tailwind"],
    image: shopsee,
    live: "https://theshopsee.vercel.app/",
    code: "https://github.com/yvrjbhatiya/Shopsee",
  },
  {
    id: "whisper",
    title: "Whisper",
    description:
      "A real-time chat application that lets users connect and communicate instantly, with secure authentication and persistent message history.",
    tech: ["React.js", "Node.js", "Socket.io", "MongoDB"],
    image: whisper,
    live: "https://whisperit.vercel.app/",
    code: "https://github.com/yvrjbhatiya/Whisper",
  },
   {
    id: "edumart",
    title: "Edumart",
    description:
      "An e-commerce app for students offering a wide range of educational products, including books, stationery, and study materials.",
    tech: ["React", "Redux", "Node.js", "MongoDB"],
    image: edumart,
    live: "https://edumart-ten.vercel.app/",
    code: "https://github.com/yvrjbhatiya/Edumart",
  },
   {
    id: "plannix",
    title: "Plannix",
    description:
      "A real-time collaborative project management app allowing teams to create, assign, and track tasks efficiently.",
    tech: ["React", "Node.js", "Socket.io", "MongoDB", "GroqAI"],
    image: plannix,
    live: "https://plannix-web.vercel.app/",
    code: "https://github.com/yvrjbhatiya/Plannix",
  }
];

export default projects;
