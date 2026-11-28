import "./index.scss";

export const Skills = () => (
  <section className="skills" id="skills" tabIndex={-1} aria-labelledby="skills-title">
    <h2 id="skills-title">Tecnologias</h2>
    <dl>
      <div>
        <dt>Linguagens</dt>
        <dd>JavaScript, TypeScript</dd>
      </div>
      <div>
        <dt>Interfaces</dt>
        <dd>React, Next.js, HTML, CSS, Tailwind CSS</dd>
      </div>
      <div>
        <dt>APIs</dt>
        <dd>Node.js, Express.js</dd>
      </div>
      <div>
        <dt>Bancos de dados</dt>
        <dd>PostgreSQL, MySQL, MongoDB</dd>
      </div>
      <div>
        <dt>Nuvem e contêineres</dt>
        <dd>AWS (Lambda, S3 e CloudWatch), DigitalOcean, Docker e Kubernetes</dd>
      </div>
      <div>
        <dt>Servidores e entrega</dt>
        <dd>NGINX, Caddy, Traefik e CI/CD</dd>
      </div>
    </dl>
    <p className="skills-experience">
      Em projetos da Cofounder AI e da Xflow, configurei servidores do zero,
      cuidei dos pipelines de CI/CD e dos deploys e ajustei os recursos de nuvem
      conforme a demanda. Em fases diferentes desses projetos, usei e testei
      Caddy e Traefik.
    </p>
  </section>
);
