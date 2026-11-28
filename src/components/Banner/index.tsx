import { Container } from "react-bootstrap";
import { FiArrowDown } from "react-icons/fi";
import { ReadingStack } from "./ReadingStack";
import "./index.scss";

export const Banner = () => (
  <section className="banner" id="home" tabIndex={-1} aria-labelledby="intro-title">
    <Container>
      <div className="banner-grid">
        <div>
          <h1 id="intro-title">Diogo Jorge</h1>
          <p className="banner-role">Desenvolvedor full stack pleno</p>
          <p className="banner-summary">
            Mais de quatro anos de experiência profissional com JavaScript e TypeScript.
            Desenvolvo interfaces com React e Next.js e APIs com Node.js.
          </p>
          <p className="banner-location">Joinville, SC · Trabalho remoto</p>
          <a className="portfolio-primary" href="#projects">
            Ver projetos <FiArrowDown aria-hidden="true" />
          </a>
        </div>
        <ReadingStack />
      </div>
    </Container>
  </section>
);
