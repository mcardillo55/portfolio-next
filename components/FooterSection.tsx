import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL, newTab } from "@/lib/site";

export default function FooterSection() {
  return (
    <footer className="site-footer frame">
      <p>Michael Cardillo</p>
      <nav aria-label="Contact" className="navlinks">
        <a href={`mailto:${EMAIL}`}>Email</a>
        <a href={LINKEDIN_URL} {...newTab}>
          LinkedIn
        </a>
        <a href={GITHUB_URL} {...newTab}>
          GitHub
        </a>
        <a href={RESUME_URL} {...newTab}>
          Résumé
        </a>
      </nav>
    </footer>
  );
}
