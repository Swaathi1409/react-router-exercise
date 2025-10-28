import Heading from "../components/Heading";
import Paragraph from "../components/Paragraph";

function Achievements() {
  // Page component for Achievements route
  const achievements = [
    "Reliance UG Scholar (2024) — Selected among 5,000 from 58,000+ applicants for strong analytical and problem-solving skills",
    "HackHerWay Hackathon Finalist — Co-developed AI career guidance platform, contributed to UX, frontend, and pitch deck"
  ];

  return (
    <div>
      <Heading>Achievements</Heading>
      <ul>
        {achievements.map((ach, i) => (
          <li key={i}><Paragraph>{ach}</Paragraph></li>
        ))}
      </ul>
    </div>
  );
}

export default Achievements;
