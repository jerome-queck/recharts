import React from "react";
import { createRoot } from "react-dom/client";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

const data = [
  { name: "A", score: 10 },
  { name: "B", score: 40 },
  { name: "C", score: 25 },
  { name: "D", score: 60 },
];
function Chart() {
  return (
    <LineChart
      width={420}
      height={232}
      data={data}
      throttleDelay={1000}
      throttledEvents={["keydown"]}
    >
      <XAxis dataKey="name" />
      <YAxis />
      <Line
        dataKey="score"
        stroke="#5044bf"
        strokeWidth={3}
        isAnimationActive={false}
      />
      <Tooltip isAnimationActive={false} />
    </LineChart>
  );
}

function App() {
  return (
    <>
      <div style={{ display: "flex", gap: 12 }}>
        <Chart />
        <Chart />
      </div>
      <button>Outside chart</button>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
