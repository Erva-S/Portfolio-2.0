import { createRoot } from "react-dom/client";
import DepthText from "./DepthText";

const hero = createRoot(document.querySelector("#hero-name .hero-first-name"));
hero.render(
  <DepthText
    text="ERVA"
    layers={34}
    depth={2.4}
    depthColor="#833916"
    gradientDepth={false}
    hoverPush={0.5}
    float={false}
    tilt={10}
    pointerTracking
    smoothing={0.14}
    perspective={1500}
    autoOrbit
    orbitSpeed={0.35}
    fontSize="var(--hero-type-size)"
    fontWeight={800}
    shadow
    outline={false}
    intro
    faceColor="var(--text-primary)"
  />
);

if (import.meta.hot) import.meta.hot.dispose(() => hero.unmount());
