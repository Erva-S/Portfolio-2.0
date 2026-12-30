import { createRoot } from "react-dom/client";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollReveal from "./ScrollReveal";

const copy = document.querySelectorAll([
  ".section-heading-condensed", ".note-statement-text p",
  ".work-header-row > span:last-child", ".archive-card-title",
  ".about-narrative-copy p", ".proof-lead-copy", ".proof-record-title",
  ".proof-record-desc", ".build-lead-text", ".build-service-title",
  ".build-service-desc", ".connect-heading"
].join(", "));

const roots = Array.from(copy, element => {
  const text = element.textContent.trim().replace(/\s+/g, " ");
  const root = createRoot(element);
  root.render(
    <ScrollReveal
      as="span"
      containerClassName="portfolio-copy"
      highlightColor={null}
      mode="scrub"
      splitBy="words"
      effect="fade"
      stagger={0.05}
      duration={0.8}
      smoothing={0}
      baseOpacity={0.1}
      baseRotation={3}
      baseOffset={0}
      enableBlur={true}
      blurStrength={4}
    >
      {text}
    </ScrollReveal>
  );
  return root;
});

document.fonts.ready.then(() => ScrollTrigger.refresh(true));
if (import.meta.hot) import.meta.hot.dispose(() => roots.forEach(root => root.unmount()));
