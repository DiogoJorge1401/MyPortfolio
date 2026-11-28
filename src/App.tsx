import "./App.scss";
import { Banner } from "./components/Banner";
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { NavBar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";

export const App = () => {
  return (
    <>
      <a className="skip-link" href="#main-content">Pular para o conteúdo</a>
      <NavBar />
      <main id="main-content" tabIndex={-1}>
        <Banner />
        <Projects />
        <div className="closing">
          <div className="container">
            <Skills />
            <Contact />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};
