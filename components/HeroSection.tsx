import Circuit from "@/components/Circuit";
import { FileIcon, MailIcon } from "@/components/Icons";
import { EMAIL, RESUME_URL, newTab } from "@/lib/site";

export default function HeroSection() {
  return (
    <div className="b-first">
      <section className="frame b-hero" aria-labelledby="hero-title">
        <div className="b-blurb">
          <div className="eyebrow">Senior full-stack engineer</div>
          <h1 id="hero-title">
            From the kernel
            <br />
            to the <em>browser.</em>
          </h1>
          <p>
            I build payment tools in Angular and Go at Capital One. Earlier, I
            turned market data packets into charts at Algo-Logic and wrote a
            Linux system call at Cisco.
          </p>
          <div className="actions">
            <a className="cta primary" href={RESUME_URL} {...newTab}>
              <FileIcon />
              View résumé
            </a>
            <a className="cta" href={`mailto:${EMAIL}`}>
              <MailIcon />
              Email me
            </a>
          </div>
        </div>
        <Circuit />
      </section>
    </div>
  );
}
