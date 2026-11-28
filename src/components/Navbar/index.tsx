import { useEffect, useRef, useState } from "react";
import { Container } from "react-bootstrap";
import { FiMenu, FiX } from "react-icons/fi";
import { SocialIcons } from "../SocialIcons";
import "./index.scss";

const sections = [
  { id: "projects", label: "Projetos" },
  { id: "skills", label: "Tecnologias" },
  { id: "connect", label: "Contato" },
] as const;

export const NavBar = () => {
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const resetAtDesktop = () => {
      if (desktop.matches) setExpanded(false);
    };
    desktop.addEventListener("change", resetAtDesktop);
    return () => desktop.removeEventListener("change", resetAtDesktop);
  }, []);

  const visitSection = (id: string) => {
    setExpanded(false);
    document.getElementById(id)?.focus({ preventScroll: true });
  };

  return (
    <header className="masthead">
      <nav
        aria-label="Navegação principal"
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !expanded) return;
          event.preventDefault();
          setExpanded(false);
          toggle.current?.focus();
        }}
      >
        <Container className="masthead-grid">
          <a className="masthead-brand" href="#home" onClick={() => visitSection("home")}>
            Diogo Jorge
          </a>
          <button
            ref={toggle}
            type="button"
            className="masthead-toggle"
            aria-label="Menu de navegação"
            aria-controls="portfolio-nav"
            aria-expanded={expanded}
            onClick={() => setExpanded((open) => !open)}
          >
            Menu {expanded ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
          <div className="masthead-links" id="portfolio-nav">
            <ul>
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={() => visitSection(id)}>{label}</a>
                </li>
              ))}
            </ul>
            <SocialIcons />
          </div>
        </Container>
      </nav>
    </header>
  );
};
