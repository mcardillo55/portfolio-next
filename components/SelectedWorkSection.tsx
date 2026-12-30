"use client";

import { useState } from "react";

const studies = [
  {
    label: "Payments",
    org: "Capital One",
    title: "Resolving payment exceptions",
    body: "Operations teams need a way to handle ACH and check payments that require extra attention. I led development of a tool for resolving those exceptions, coordinating four teams from the first release through a broader rollout.",
    extra:
      "I also manage weekly production releases across 12 services and help engineers outside my team contribute to the platform.",
    tech: "TypeScript, Angular, NestJS, Go, Kafka, AWS",
    stat: "12 services",
    why: "Weekly production releases",
  },
  {
    label: "Market data",
    org: "Algo-Logic Systems",
    title: "Reading the market packet by packet",
    body: "A network capture records individual messages. Someone looking for a trading opportunity needs to see how those messages relate in time.",
    extra:
      "I built a pipeline that converted packet captures into charts in a React interface, making it possible to inspect events at nanosecond resolution.",
    tech: "Python, NumPy, pandas, Cassandra, React",
    stat: "1 ns",
    why: "Market data resolution",
  },
  {
    label: "EV charging",
    org: "Algo-Logic Systems",
    title: "From charger authorization to billing",
    body: "I built a platform that authenticated drivers, authorized chargers, tracked charging sessions and billed customers through Stripe.",
    extra:
      "I also designed a telemetry system to process live readings from hundreds of sensors and chargers, using MQTT to move readings, TimescaleDB to store them and Grafana to display them.",
    tech: "MQTT, Node-RED, TimescaleDB, Grafana, Stripe",
    stat: "Hundreds",
    why: "Connected sensors and chargers",
  },
  {
    label: "Linux kernel",
    org: "Cisco Systems",
    title: "Keeping a kernel in sync",
    body: "Every quarter, the kernel team had to merge thousands of upstream patches into an internal branch. Building and testing the new kernel was part of the same weeklong process.",
    extra:
      "I automated the merge, build and test steps. That brought the quarterly sync down to three days.",
    tech: "Linux, Python, Bash, C, Yocto",
    stat: "3 days",
    why: "Quarterly sync, down from a week",
  },
];

export default function SelectedWorkSection() {
  const [active, setActive] = useState(0);
  const study = studies[active];

  return (
    <section className="frame b-work" id="work" aria-labelledby="work-title">
      <h2 id="work-title">Selected work</h2>
      <div className="b-switch" role="group" aria-label="Select a project">
        {studies.map((s, i) => (
          <button
            key={s.label}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <article className="case" aria-live="polite">
        <div>
          <div className="eyebrow">{study.org}</div>
          <h3>{study.title}</h3>
          <p>{study.body}</p>
          <p>{study.extra}</p>
          <p className="tech">{study.tech}</p>
        </div>
        <div className="case-no">
          <strong>{study.stat}</strong>
          <span>{study.why}</span>
        </div>
      </article>
    </section>
  );
}
