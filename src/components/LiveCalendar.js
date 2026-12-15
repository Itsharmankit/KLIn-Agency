"use client";
import { useEffect, useState } from "react";
import "./Widgets.css";

const heads = ["M", "T", "W", "T", "F", "S", "S"];

// This month on the visitor's clock, today marked; the time ticks each minute.
export default function LiveCalendar() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  // Before hydration there is no visitor clock: render an empty grid of the same shape.
  const y = now?.getFullYear(), m = now?.getMonth();
  const days = now ? new Date(y, m + 1, 0).getDate() : 30;
  const lead = now ? (new Date(y, m, 1).getDay() + 6) % 7 : 0;
  const today = now?.getDate();

  return (
    <div className="ui">
      <p className="ui__label">
        {now ? now.toLocaleDateString(undefined, { month: "long", year: "numeric" }) : "Schedule"}
        <span className="ui__badge">{now ? now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" }) : ""}</span>
      </p>
      <div className="cal">
        {heads.map((h, i) => <b key={i}>{h}</b>)}
        {Array.from({ length: lead }, (_, i) => <span key={`l${i}`} />)}
        {Array.from({ length: days }, (_, i) => (
          <span key={i} className={i + 1 === today ? "is-on" : i + 1 < today ? "is-past" : undefined}>{i + 1}</span>
        ))}
      </div>
    </div>
  );
}
