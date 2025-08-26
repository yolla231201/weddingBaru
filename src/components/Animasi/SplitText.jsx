import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText as GSAPSplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, GSAPSplitText);

const SplitText = ({
  text,
  className = "",
  delay = 0.1,
  duration = 0.6,
  ease = "power3.out",
  splitType = "chars",
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "0px",
  textAlign = "center",
}) => {
  const ref = useRef(null);
  const tlRef = useRef(null);
  const scrollTriggerRef = useRef(null);

  useEffect(() => {
    if (!ref.current || !text) return;
    const el = ref.current;

    let splitter;
    try {
      splitter = new GSAPSplitText(el, { type: splitType });
    } catch (e) {
      console.error("SplitText error:", e);
      return;
    }

    let targets = splitter[splitType] || splitter.chars;

    tlRef.current = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: `top 80%`,
        toggleActions: "play none none none",
        onToggle: (self) => (scrollTriggerRef.current = self),
      },
    });

    tlRef.current.fromTo(
      targets,
      { ...from, force3D: true },
      {
        ...to,
        duration,
        ease,
        stagger: delay,
        force3D: true,
      }
    );

    return () => {
      // Cleanup
      if (tlRef.current) tlRef.current.kill();
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.kill();
        scrollTriggerRef.current = null;
      }
      if (splitter) splitter.revert();
      gsap.killTweensOf(targets);
    };
  }, [text, delay, duration, ease, splitType, from, to]);

  return (
    <p
      ref={ref}
      className={`split-parent overflow-hidden inline-block whitespace-normal ${className}`}
      style={{ textAlign }}
    >
      {text}
    </p>
  );
};

export default SplitText;
