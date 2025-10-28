import Heading from "../components/Heading";
import SubHeading from "../components/SubHeading";
import Paragraph from "../components/Paragraph";

function Experience() {
  const experiences = [
    {
      role: "Web Development Intern - RISE Program",
      company: "Tamizhan Skills (Remote)",
      year: "June 2025 – July 2025",
      description: "Built responsive web applications using HTML, CSS, and JavaScript. Enhanced a resume builder with dynamic forms, live preview, and PDF export, reducing manual effort by 50%. Managed the project on Git/GitHub with 10+ commits and fixed 15+ issues via debugging and self-review."
    }
  ];

  return (
    <div>
      <Heading>Experience</Heading>
      {experiences.map((exp, i) => (
        <div key={i}>
          <SubHeading>{exp.role}</SubHeading>
          <Paragraph>{exp.company} ({exp.year})</Paragraph>
          <Paragraph>{exp.description}</Paragraph>
        </div>
      ))}
    </div>
  );
}

export default Experience;
