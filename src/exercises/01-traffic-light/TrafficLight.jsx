import { useState } from "react";
import "./TrafficLight.css";

const signals = [
  { color: "red", message: "멈추세요!" },
  { color: "yellow", message: "주의하세요!" },
  { color: "green", message: "출발하세요!" },
];

function TrafficLight() {
  const [index, setIndex] = useState(0);
  const current = signals[index];

  function nextSignal() {
    setIndex((prev) => (prev + 1) % signals.length);
  }

  function previousSignal() {
    setIndex((prev) => (prev + signals.length - 1) % signals.length);
  }

  return (
    <main className="traffic-app" data-signal={current.color}>
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light" aria-hidden="true">
        {signals.map((signal, i) => (
          <div
            key={signal.color}
            className={`light ${signal.color}${i === index ? " active" : ""}`}
          />
        ))}
      </div>

      <p className="message" role="status">{current.message}</p>

      <div className="actions">
        <button type="button" onClick={previousSignal}>이전 신호</button>
        <button type="button" onClick={nextSignal}>신호 변경하기</button>
        <button type="button" onClick={() => setIndex(0)}>초기화</button>
      </div>
    </main>
  );
}

export default TrafficLight;
