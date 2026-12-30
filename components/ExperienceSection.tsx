const jobs = [
  {
    company: "Capital One",
    role: "Senior Software Engineer (Principal Associate)",
    dates: "Jul 2025 – Present",
    location: "McLean, VA",
  },
  {
    company: "Algo-Logic Systems",
    role: "Software Engineer, then Senior Software Engineer",
    dates: "Feb 2021 – Jun 2025",
    location: "San Jose, CA",
  },
  {
    company: "Cisco Systems",
    role: "Software Engineer, Linux Kernel Team",
    dates: "Sep 2011 – Sep 2016",
    location: "San Jose, CA",
  },
];

export default function ExperienceSection() {
  return (
    <section className="frame b-cv" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      {jobs.map((job) => (
        <article key={job.company}>
          <span>{job.dates}</span>
          <div>
            <h3>{job.company}</h3>
            <p>{job.role}</p>
          </div>
          <span>{job.location}</span>
        </article>
      ))}
    </section>
  );
}
