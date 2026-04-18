import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Crafting Modern Web Experiences</h2>
            <h1>
              WASHIM
              <br />
              <span>REJA</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>Frontend Developer &amp; Creative Video Editor</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Frontend</div>
              <div className="landing-h2-2">Video Editor</div>
            </h2>
            <h2>
              <div className="landing-h2-info">
                I build responsive, animated websites and create cinematic
                content that tells stories.
              </div>
              <div className="landing-h2-info-1">
                Responsive web experiences with a cinematic creative edge.
              </div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
