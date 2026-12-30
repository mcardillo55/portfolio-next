import { newTab } from "@/lib/site";

const projects = [
  {
    name: "cbpro-trader",
    href: "https://github.com/mcardillo55/cbpro-trader",
    stat: "200+ GitHub stars",
    text: "I built a Python trading engine that processed a live Coinbase Pro feed. A React dashboard and a terminal interface offered two ways to follow the same market activity.",
  },
  {
    name: "Air Quality for GNOME",
    href: "https://extensions.gnome.org/extension/3574/air-quality/",
    stat: "900+ downloads",
    text: "I wrote a GNOME extension that pulls readings from nearby PurpleAir sensors and puts local air quality in the desktop’s top bar.",
  },
];

export default function ProjectsSection() {
  return (
    <section className="frame a-projects" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Open source</h2>
      {projects.map((project) => (
        <article className="a-project" key={project.name}>
          <h3>
            <a href={project.href} {...newTab}>
              {project.name}
            </a>
          </h3>
          <p>{project.text}</p>
          <small>{project.stat}</small>
        </article>
      ))}
    </section>
  );
}
