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
          <Experience/>
          <Skills/>
          <Projects/>
          <Certificates/>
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
        <Route path="/skills" element={<Skills />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/certificates/:id" element={<CertificateDetail/>}/>
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;
