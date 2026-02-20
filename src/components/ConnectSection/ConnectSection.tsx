import "./ConnectSection.css";
import { useEffect, useMemo, useState } from "react";

import a from "../../assets/icons/a.png";
import dd from "../../assets/icons/dd.png";
import n from "../../assets/icons/n.png";
import mailchimp from "../../assets/icons/mailchimp.png";
import orangeicon from "../../assets/icons/orangeicon.png";
import qb from "../../assets/icons/qb.png";
import snowflake from "../../assets/icons/snowflake.png";

const ConnectSection = () => {
  const iconSources = useMemo(
    () => [dd, mailchimp, qb, a, orangeicon, n],
    []
  );

  const trayItems = ["ERP", "CRM", "Subscriptions", "Legacy billing", "Booking system"];

  const [flipped, setFlipped] = useState<boolean[]>(
    () => iconSources.map(() => false)
  );

  const [trayFlipped, setTrayFlipped] = useState<boolean[]>(
    () => trayItems.map(() => false)
  );

  const [pspFlipped, setPspFlipped] = useState<boolean[]>(
    () => new Array(4).fill(false)
  );

  useEffect(() => {
    const timers: number[] = [];

    const schedule = (
      length: number,
      setter: React.Dispatch<React.SetStateAction<boolean[]>>
    ) => {
      const run = (i: number) => {
        const delay = 3500 + Math.random() * 3500;

        const t = window.setTimeout(() => {
          setter(prev => {
            const next = [...prev];
            next[i] = !next[i];
            return next;
          });

          run(i);
        }, delay);

        timers.push(t);
      };

      for (let i = 0; i < length; i++) {
        const initialDelay = 800 + Math.random() * 2600;
        const t0 = window.setTimeout(() => run(i), initialDelay);
        timers.push(t0);
      }
    };

    schedule(iconSources.length, setFlipped);
    schedule(trayItems.length, setTrayFlipped);
    schedule(4, setPspFlipped);

    return () => {
      timers.forEach(t => clearTimeout(t));
    };
  }, [iconSources, trayItems.length]);

  return (
    <section className="connect-section">
      <div className="connect-section__container">
        <p className="connect-section__intro">
          <span className="connect-section__introStrong">
            Connect to existing systems.
          </span>{" "}
          Orchestrate payments across multiple processors, build custom workflows,
          and connect to third parties using APIs, partner apps or pre-built integrations.
        </p>

        <div className="connect-diagram">
          <div className="connect-diagram__bg" />

          <svg
            className="connect-diagram__svg"
            viewBox="0 0 1200 500"
            preserveAspectRatio="none"
          >
            <path className="c-line" d="M430 136 L430 185" />
            <path className="c-line" d="M770 136 L770 185" />
            <path className="c-line" d="M430 217 L430 252 Q430 260 438 260 L560 260" />
            <path className="c-line" d="M770 217 L770 252 Q770 260 762 260 L640 260" />
            <path className="c-line" d="M247 260 L320 260" />
            <path className="c-line" d="M520 260 L560 260" />
            <path className="c-line" d="M640 260 L900 260" />
            <path className="c-line" d="M900 260 L1120 260" />
            <path className="c-line" d="M600 300 L600 315" />
            <path className="c-line" d="M600 347 L600 400" />
            <path className="c-line" d="M600 400 Q600 410 590 410 L540 410 Q530 410 530 420 L530 435" />
            <path className="c-line" d="M600 400 Q600 410 595 410 L580 410 Q570 410 570 420 L570 435" />
            <path className="c-line" d="M600 400 Q600 410 605 410 L620 410 Q630 410 630 420 L630 435" />
            <path className="c-line" d="M600 400 Q600 410 610 410 L660 410 Q670 410 670 420 L670 435" />
          </svg>

          <div className="tray">
            {trayItems.map((label, i) => (
              <div key={i} className="tray__slot">
                <div className="tray-flip">
                  <div className="tray-flip__sizer tray__item tray__item--inactive">
                    {label}
                  </div>

                  <div className={`flip-inner ${trayFlipped[i] ? "is-flipped" : ""}`}>
                    <div className="flip-face flip-front">
                      <div className="tray__item tray__item--inactive">{label}</div>
                    </div>

                    <div className="flip-face flip-back" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="node node--sdk">SDK</div>
          <div className="node node--event">Event Destinations</div>
          <div className="node node--data">Data Pipeline</div>
          <div className="node node--stripe">stripe</div>
          <div className="node node--orch">Orchestration</div>

          <div className="psp-row">
            {pspFlipped.map((isFlipped: boolean, i: number) => (
              <div key={i} className="psp-flip">
                <div className="psp-flip__sizer psp">PSP</div>

                <div className={`flip-inner ${isFlipped ? "is-flipped" : ""}`}>
                  <div className="flip-face flip-front">
                    <div className="psp">PSP</div>
                  </div>
                  <div className="flip-face flip-back" />
                </div>
              </div>
            ))}
          </div>

          <div className="icons">
            {iconSources.map((src, i) => (
              <div key={i} className="flip-container">
                <div className={`flip-inner ${flipped[i] ? "is-flipped" : ""}`}>
                  <div className="flip-face flip-front">
                    <img src={src} alt="" />
                  </div>
                  <div className="flip-face flip-back" />
                </div>
              </div>
            ))}
          </div>

          <div className="node node--market">
            App Marketplace ↗
          </div>

          <div className="snowflake">
            <img src={snowflake} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConnectSection;