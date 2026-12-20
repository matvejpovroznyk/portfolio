import Header from "../components/Header/Header";
import Hero from "../components/home/Hero";
import About from "../components/home/About/About";
import Projects from "../components/home/Projects";
import Skills from "../components/home/Skills";
import Articles from "../components/home/Articles/Articles"
import Contacts from "../components/home/Contacts"
import Footer from "../components/Footer/Footer"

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
