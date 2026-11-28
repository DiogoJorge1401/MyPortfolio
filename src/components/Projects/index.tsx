import { Container } from "react-bootstrap";
import { FiArrowUpRight } from "react-icons/fi";
import lumaHeroSmall from "../../assets/img/luma-hero-538.webp";
import lumaHero from "../../assets/img/luma-hero.webp";
import { ProjectCard } from "../ProjectCard";
import { studies } from "./projects";
import "./index.scss";

export const Projects = () => (
  <>
    <section className="projects-feature-section" id="projects" tabIndex={-1} aria-labelledby="projects-title">
      <Container>
        <h2 id="projects-title">Projetos em destaque</h2>

        <article className="projects-feature">
          <div className="projects-feature-copy">
            <h3>Luma</h3>
            <p>
              Desafio pessoal de front-end: implementei uma interface responsiva para
              uma plataforma de cursos com Next.js, TypeScript e Tailwind CSS.
            </p>
            <div className="projects-actions">
              <a className="portfolio-primary" href="https://diogojorge1401.github.io/buzzvel-fe-test-2026/">
                Abrir demonstração <FiArrowUpRight aria-hidden="true" />
              </a>
              <a className="portfolio-link" href="https://github.com/DiogoJorge1401/buzzvel-fe-test-2026">
                Ver código no GitHub
              </a>
            </div>
          </div>
          <img
            className="projects-feature-image"
            src={lumaHero}
            srcSet={`${lumaHeroSmall} 538w, ${lumaHero} 1076w`}
            sizes="(min-width: 1460px) 820px, (min-width: 992px) 56vw, calc(100vw - 2.5rem)"
            width={1076}
            height={732}
            alt="Página inicial da Luma, com uma chamada para explorar cursos e a foto de uma pessoa usando um notebook."
            loading="lazy"
            decoding="async"
          />
        </article>
      </Container>
    </section>

    <section className="projects-cases-section" aria-labelledby="cases-title">
      <Container>
        <h2 id="cases-title">Projetos profissionais</h2>
        <div className="projects-cases">
          <article>
            <span className="case-index" aria-hidden="true">01</span>
            <h3>Cofounder AI</h3>
            <p>
              Implementei webhooks da Hotmart com Supabase Edge Functions para registrar
              pagamentos e atualizar assinaturas. Em outro fluxo, usei PostgreSQL
              para evitar registros duplicados em importações em lote.
            </p>
          </article>
          <article>
            <span className="case-index" aria-hidden="true">02</span>
            <h3>Instituto Marcos Salomão</h3>
            <p>
              No projeto Napoleão, trabalhei no envio autenticado de documentos
              e na integração da aplicação web com serviços de agentes para exibir
              respostas à medida que eram geradas.
            </p>
          </article>
        </div>
      </Container>
    </section>

    <section className="projects-studies-section" aria-labelledby="studies-title">
      <Container>
        <h2 id="studies-title">Estudos e experimentos</h2>
        <ul className="projects-archive">
          {studies.map((study) => <li key={study.link}><ProjectCard {...study} /></li>)}
        </ul>
      </Container>
    </section>

    <section className="personal-note" id="fora-do-codigo" aria-labelledby="personal-title">
      <Container>
        <h2 id="personal-title">Fora do código</h2>
        <p>
          Gosto de treinar forte, cuidar da alimentação e ler livros. Acompanho o que
          há de novo sobre treino e nutrição e gosto de descobrir jeitos de simplificar
          a rotina — às vezes para ganhar tempo, outras para gastar menos ou poupar energia.
        </p>
      </Container>
    </section>
  </>
);
