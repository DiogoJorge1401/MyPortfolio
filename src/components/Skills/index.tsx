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
    </dl>
  </section>
);
