import Heading from "../components/Heading";
import Paragraph from "../components/Paragraph";
import "./Skills.css";

function Skills() {
  const skills = [
    "C", "Python", "C++", "Java", "HTML", "CSS", "JavaScript", "ReactJS",
    "NodeJS", "Express.js", "REST APIs", "MySQL", "MongoDB", "Vercel",
    "Render", "GitHub", "Eclipse", "VS Code", "Notion", "Postman"
  ];

  return (
    <div className="skills-container">
      <Heading>Skills</Heading>
      <div className="skills-row">
        {skills.map((skill, i) => (
          <div key={i} className="skill-card">
            <Paragraph>{skill}</Paragraph>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
