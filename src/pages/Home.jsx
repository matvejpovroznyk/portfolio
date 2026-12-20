import Header from "../components/Header/Header.jsx";
import Hero from "../components/home/Hero/Hero.jsx";
import About from "../components/home/About/About.jsx";
import Projects from "../components/home/Projects/Projects.jsx";
import Skills from "../components/home/Skills/Skills.jsx";
import Articles from "../components/home/Articles/Articles.jsx"
import Contacts from "../components/home/Contacts/Contacts.jsx"
import Footer from "../components/Footer/Footer.jsx"

const Home = function () {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Articles />
        <Contacts/>
      </main>
      <Footer/>
    </>
  );
};

export default Home;
