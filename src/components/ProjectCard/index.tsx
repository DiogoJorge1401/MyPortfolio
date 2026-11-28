import { FiArrowUpRight } from "react-icons/fi";
import "./index.scss";

interface ProjectCardProps {
  readonly title: string;
  readonly description: string;
  readonly imgUrl: string;
  readonly link: string;
}

export const ProjectCard = ({ description, imgUrl, title, link }: ProjectCardProps) => (
  <article className="project-card">
    <img src={imgUrl} alt="" loading="lazy" decoding="async" />
    <div className="project-card-copy">
      <h3>
        <a href={link}>{title} <FiArrowUpRight aria-hidden="true" /></a>
      </h3>
      <p>{description}</p>
    </div>
  </article>
);
