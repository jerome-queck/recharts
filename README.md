# Brush mouse buttons

This example runs on Recharts 3.11.3 with React 18.3.1. Run `npm install` and `npm start` or open the project in StackBlitz.

1. Right-click the shaded part of the brush or one of its handles. Dismiss the context menu with Escape. The drag counter increments even without any movement.
2. Reload. Use the middle mouse button to drag the shaded part about 85 pixels to the right. The range changes and the counter increments.
3. Reload. Hold the primary button on the band, press and release the middle button, then move right with the primary button still down. The counter increments before the primary button is released and the band stops responding.

Only the primary mouse button should start or finish a mouse drag. A normal primary-button drag should still move the band and increment the counter once.
