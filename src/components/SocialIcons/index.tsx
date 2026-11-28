import { FiGithub, FiLinkedin } from "react-icons/fi";
import "./index.scss";

export const socialProfiles = {
  linkedin: "https://www.linkedin.com/in/diogo-jorge-br/",
  github: "https://github.com/DiogoJorge1401",
} as const;

export const SocialIcons = () => {
  return (
    <div className="social-icons">
      <a href={socialProfiles.linkedin} aria-label="Diogo Jorge no LinkedIn" title="LinkedIn">
        <FiLinkedin aria-hidden="true" />
      </a>

      <a href={socialProfiles.github} aria-label="Diogo Jorge no GitHub" title="GitHub">
        <FiGithub aria-hidden="true" />
      </a>
    </div>
  );
};
