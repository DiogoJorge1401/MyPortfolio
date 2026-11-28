import { FiArrowUpRight } from "react-icons/fi";
import { socialProfiles } from "../SocialIcons";
import "./index.scss";

export const Contact = () => (
  <section className="contact" id="connect" tabIndex={-1} aria-labelledby="contact-title">
    <h2 id="contact-title">Contato</h2>
    <p>Para conversar sobre oportunidades ou projetos, me encontre no LinkedIn.</p>
    <a className="portfolio-primary" href={socialProfiles.linkedin}>
      Acessar meu LinkedIn <FiArrowUpRight aria-hidden="true" />
    </a>
  </section>
);
