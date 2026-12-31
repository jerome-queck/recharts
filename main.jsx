import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Bar, BarChart, Brush, XAxis } from 'recharts';

const data = Array.from({ length: 12 }, (_, i) => ({ label: String(i), value: 1 + (i * 7) % 13 }));

function App() {
  const [range, setRange] = useState({ startIndex: 2, endIndex: 7 });
  const [drags, setDrags] = useState(0);

  return (
    <main>
      <h1>Brush mouse buttons</h1>
      <p>Right-click the shaded band. Then drag it using the middle mouse button.</p>
      <p>Only a primary-button drag should change the range or finish a drag.</p>
      <output>Range {range.startIndex}–{range.endIndex} · onDragEnd calls {drags}</output>
      <BarChart width={540} height={260} data={data}>
        <XAxis dataKey="label" />
        <Bar dataKey="value" fill="#395fa1" isAnimationActive={false} />
        <Brush
          dataKey="label"
          height={36}
          startIndex={2}
          endIndex={7}
          onChange={setRange}
          onDragEnd={() => setDrags(n => n + 1)}
        />
      </BarChart>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
