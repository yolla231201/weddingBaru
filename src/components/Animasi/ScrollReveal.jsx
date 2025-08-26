import { useEffect, useRef } from "react";
import "./ScrollReveal.css";

export default function ScrollReveal({ children, className = "" }) {
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.current.classList.add("sr-visible");
        } else {
          ref.current.classList.remove("sr-visible");
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => ref.current && observer.unobserve(ref.current);
  }, []);

  return (
    <div ref={ref} className={`sr-element ${className}`}>
      {children}
    </div>
  );
}
