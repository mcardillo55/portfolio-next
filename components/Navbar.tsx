import { StackIcon } from "@/components/Icons";
import { GITHUB_URL, LINKEDIN_URL, newTab } from "@/lib/site";

export default function Navbar() {
  return (
    <header className="site-header frame">
      <a className="brand" href="#top">
        <StackIcon />
        Michael Cardillo
      </a>
      <nav aria-label="Primary" className="navlinks">
        <a href="#work">Selected work</a>
        <a href="#experience">Experience</a>
        <a href={GITHUB_URL} {...newTab}>
          GitHub
        </a>
        <a href={LINKEDIN_URL} {...newTab}>
          LinkedIn
        </a>
      </nav>
    </header>
  );
}
