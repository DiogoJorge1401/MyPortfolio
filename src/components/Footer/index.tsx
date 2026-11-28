import { Container } from "react-bootstrap";
import { SocialIcons } from '../SocialIcons';
import "./index.scss";

export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <p>© Diogo Jorge</p>
        <SocialIcons />
      </Container>
    </footer>
  );
};
