import React, { useState } from "react";
import Heading from "../components/Heading";
import Paragraph from "../components/Paragraph";
import Button from "../components/Button";

export default function Thermostat() {
  const [temperature, setTemperature] = useState(32);
  const [unit, setUnit] = useState("C");

  const increaseTemp = () => setTemperature((t) => t + 1);
  const decreaseTemp = () => setTemperature((t) => t - 1);

  const toggleUnit = () => {
    if (unit === "C") {
      setTemperature(Math.round((temperature * 9) / 5 + 32));
      setUnit("F");
    } else {
      setTemperature(Math.round(((temperature - 32) * 5) / 9));
      setUnit("C");
    }
  };

  return (
    <div className="app">
      <Heading>Thermostat</Heading>
      <Paragraph>{`${temperature}°${unit}`}</Paragraph>
      <div className="button">
        <Button onClick={increaseTemp}>+</Button>
        <Button onClick={decreaseTemp}>-</Button>
        <Button onClick={toggleUnit}>
          {unit === "C" ? "°F" : "°C"}
        </Button>
      </div>
    </div>
  );
}
