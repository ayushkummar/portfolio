import React from 'react';
import './About.css';
import theme_pattern from '../../Assets/theme_pattern.svg';
import profile from '../../Assets/about_profile.svg';

const About = () => {
  return (
    <div id='about' className='about'>
      <div className="about-title">
        <h1>About Me</h1>
        <img src={theme_pattern} alt="" />
      </div>

      {/* About Section */}
      <div className="about-section">
        <div className="about-left">
          <img src={profile} alt="" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>
              I’m Ayush Mishra, a passionate web developer who enjoys turning ideas into interactive and visually appealing digital experiences. With a strong focus on front-end technologies like React and JavaScript,
            </p>
            <p>
              I strive to create user-friendly interfaces that not only look great but also function seamlessly. My journey in web development has been driven by a love for problem-solving and a desire to continuously learn and grow in this ever-evolving field.
            </p>
          </div>

          {/* Skills */}
          <div className="about-skills">
            <div className="about-skill">
              <p>AI & Machine Learning</p>
              <hr style={{ width: "80%" }} />
            </div>
            <div className="about-skill">
              <p>React Js</p>
              <hr style={{ width: "70%" }} />
            </div>
            <div className="about-skill">
              <p>JavaScript</p>
              <hr style={{ width: "60%" }} />
            </div>
            <div className="about-skill">
              <p>Next Js</p>
              <hr style={{ width: "40%" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Section */}
      <div className="about-achievements">
        <div className="about-achievement">
          <h1>3+</h1>
          <p>YEARS OF EXPERIENCE</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>10+</h1>
          <p>PROJECTS COMPLETED</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>...</h1>
          <p>HAPPY CLIENTS</p>
        </div>
      </div>
    </div>
  );
};

export default About;
