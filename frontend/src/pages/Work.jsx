
import Navbar from "../components/Navbar";
import Skills from "../components/Skills";
import Projects from "../components/Projects";

function Work() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050807] pt-[76px]">
        {/* PROJECTS FIRST */}
        <Projects />

        {/* SKILLS AFTER PROJECTS */}
        <Skills />
      </main>
    </>
  );
}

export default Work;
