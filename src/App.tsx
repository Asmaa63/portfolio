import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./Componetents/Header";
import Home from "./Sections/Home";
import Projects from "./Sections/Projects";
import Education from "./Sections/Education";
import Experience from "./Sections/Experience";
import Skills from "./Sections/Skills";
import Certificates from "./Sections/Certificates";
import About from "./Sections/About";
import Footer from "./Componetents/Footer";
import CertificateDetail from "./Sections/CertificateDetail";
import Services from "./Sections/Services";
import Contact from "./Sections/Contact";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={
          <>
          <Home/>
          <About/>
          <Education/>
          <Skills/>
          <Experience/>
          <Services/>
          <Projects/>
          <Certificates/>
          <Contact/>
          </>
        } />
        <Route path="/about" element={
          <>
          <About/>
          <Education/>
          <Experience/>
          </>
        }/>
        <Route path="/projects" element={<Projects />} />
        <Route path="/Experience" element={<Experience/>} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/services" element={<Services/>} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/certificates/:id" element={<CertificateDetail/>}/>
        <Route path="/Contact" element={<Contact/>} />
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;
