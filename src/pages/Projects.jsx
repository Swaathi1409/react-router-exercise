import Heading from "../components/Heading";
import SubHeading from "../components/SubHeading";
import Paragraph from "../components/Paragraph";
import Button from "../components/Button";

function Projects() {
  const projects = [
    {
      title: "Self Portfolio",
      description: "A fully responsive personal portfolio built with HTML, CSS, and JavaScript, showcasing projects, skills, and hobbies with interactive UI/UX features.",
      link: "https://github.com/Swaathi1409/swaathi-portfolio"
    },
    {
      title: "Blog Site - Quill Nest",
      description: "A blogging platform with secure posts, real-time updates, and an interactive UI. Built with React, Node.js, Express.js, and MongoDB; deployed on Render.",
      link: "https://github.com/Swaathi1409/my-blog-site"
    },
    {
      title: "Customer Feedback Management System (CFMS)",
      description: "A feedback platform with secure role-based access, admin dashboard, and analytics. Built using MySQL, Node.js, and Express.js.",
      link: "https://github.com/Swaathi1409/cfms"
    },
    {
      title: "PayShield - Fraud Detection System",
      description: "A fraud detection system to alert customers and block fraudulent transactions.",
      link: "https://github.com/Swaathi1409/PayShield"
    }
  ];

  return (
    <div>
      <Heading>Projects</Heading>
      {projects.map((proj, i) => (
        <div key={i}>
          <SubHeading>{proj.title}</SubHeading>
          <Paragraph>{proj.description}</Paragraph>
          <Button onClick={() => window.open(proj.link, "_blank")}>
            View Project
          </Button>
        </div>
      ))}
    </div>
  );
}

export default Projects;
