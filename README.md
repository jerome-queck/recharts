# Recharts keyboard focus reproduction

Run `npm install` then `npm run dev`. Open the printed local URL and keep the pointer away from the charts. Both charts use a one-second throttle for keydown events.

1. Press Tab, Right, Right, then click **Outside chart** before the second is up. The first tooltip clears and then returns over C even though the button has focus.
2. Reload. Press Tab, Right, Tab, Right within one second. The first chart goes to C and the focused chart stays at A. Only the second chart should show a tooltip at B.
3. Reload. Press Tab, Right, Right and leave focus in place. The tooltip should advance to C after the delay.

The app uses the published Recharts 3.11.3 package. The screenshots below compare the two-chart case on upstream commit 42fa45709 and the fix at 4004b8dce, using a local build with the same chart props.

### Before

![First chart on C and second on A](before-switch.png)

### After

![Only the focused chart shows B](after-switch.png)
