import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Experience <span>&</span>
          <br /> timeline
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Video Editor</h4>
                <h5>Freelance</h5>
              </div>
              <h3>2022 - Present</h3>
            </div>
            <p>
              Editing cinematic videos and YouTube content, collaborating on
              freelance projects, and refining strong storytelling and visual
              editing skills.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Student</h4>
                <h5>B.Tech in CSE</h5>
              </div>
              <h3>2024 - Present</h3>
            </div>
            <p>
              Pursuing Computer Science &amp; Engineering while learning
              programming, data structures, and modern web development.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Developer</h4>
                <h5>Personal &amp; Practice Projects</h5>
              </div>
              <h3>2025 - Present</h3>
            </div>
            <p>
              Building responsive web applications, creating interactive UI
              with React and animation, and focusing on clean modern design.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
