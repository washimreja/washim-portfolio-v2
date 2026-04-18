import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    title: "Problem Solved",
    category: "YouTube Channel",
    details: "Tech troubleshooting, practical guides, audience-first content",
  },
  {
    title: "Portfolio Website",
    category: "React + Vite",
    details: "Modern UI, responsive layout, smooth interactions",
  },
  {
    title: "GadgetGhor Blog",
    category: "Tech Blog",
    details: "Gadget insights, practical guides, useful tech content",
  },
  {
    title: "Responsive UI Builds",
    category: "Frontend Practice",
    details:
      "Built modern responsive interfaces using React with smooth animations and optimized component structure.",
  },
  {
    title: "Video Editing Showcase",
    category: "Creative Work",
    details:
      "Created cinematic edits focused on storytelling, social media engagement, and high-quality visuals.",
  },
  {
    title: "Problem Solving Notes",
    category: "Learning Journey",
    details:
      "Documenting learning journey in C, data structures, and real-world web development concepts.",
  },
];

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          Featured <span>Projects</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Highlights</h4>
                <p>{project.details}</p>
              </div>
              <WorkImage image="/images/placeholder.webp" alt={project.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
