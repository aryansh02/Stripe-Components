import { useEffect, useRef, useState } from "react";
import "./BackboneSection.css";

const BackboneSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="backbone-section" ref={sectionRef}>
      <div className="backbone-section__container">
        <h2 className="backbone-section__heading">
          The backbone <br />
          of global commerce
        </h2>

        <div className="backbone-section__divider" />

        <div className="backbone-section__grid">
          <div
            className={`backbone-section__item ${
              activeIndex === 0 ? "is-active" : ""
            }`}
            role="button"
            tabIndex={0}
            onClick={() => setActiveIndex(prev => (prev === 0 ? null : 0))}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(prev => (prev === 0 ? null : 0));
              }
            }}
          >
            <h3>135+</h3>
            <p>Currencies and payment methods supported</p>
          </div>

          <div
            className={`backbone-section__item ${
              activeIndex === 1 ? "is-active" : ""
            }`}
            role="button"
            tabIndex={0}
            onClick={() => setActiveIndex(prev => (prev === 1 ? null : 1))}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(prev => (prev === 1 ? null : 1));
              }
            }}
          >
            <h3>US$1.4tn</h3>
            <p>In payments volume processed in 2024</p>
          </div>

          <div
            className={`backbone-section__item ${
              activeIndex === 2 ? "is-active" : ""
            }`}
            role="button"
            tabIndex={0}
            onClick={() => setActiveIndex(prev => (prev === 2 ? null : 2))}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(prev => (prev === 2 ? null : 2));
              }
            }}
          >
            <h3>99.999%</h3>
            <p>Historical uptime for Stripe services</p>
          </div>

          <div
            className={`backbone-section__item ${
              activeIndex === 3 ? "is-active" : ""
            }`}
            role="button"
            tabIndex={0}
            onClick={() => setActiveIndex(prev => (prev === 3 ? null : 3))}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(prev => (prev === 3 ? null : 3));
              }
            }}
          >
            <h3>200M+</h3>
            <p>Active subscriptions managed on Stripe Billing</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BackboneSection;