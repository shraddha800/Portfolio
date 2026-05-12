export default function CloudPortfolio() {
  const projects = [
    {
      title: "Biometric Attendance System",
      desc: "Face recognition based attendance system using AI-powered biometric authentication.",
      link: "https://github.com/shraddha800/News-Aggregator",
    },
    {
      title: "News Aggregator",
      desc: "Smart news platform that collects and organizes articles from multiple sources.",
      link: "https://github.com/shraddha800/News-Aggregator",
    },
    {
      title: "Cloud Portfolio Website",
      desc: "Responsive portfolio website deployed with modern cloud technologies.",
      link: "https://github.com/shraddha800",
    },
  ];

  const skills = [
    "Cloud Computing",
    "Java",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "MySQL",
    "GitHub",
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#111827] font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide">
            SHRADDHA SHARATH
          </h1>

          <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
            <a href="#about" className="hover:text-black transition">
              ABOUT
            </a>
            <a href="#skills" className="hover:text-black transition">
              SKILLS
            </a>
            <a href="#projects" className="hover:text-black transition">
              PROJECTS
            </a>
            <a href="#contact" className="hover:text-black transition">
              CONTACT
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-5">
            Engineering Student
          </p>

          <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Building Modern
            <span className="block text-gray-400">
              Cloud Experiences.
            </span>
          </h2>

          <p className="text-lg text-gray-600 leading-8 max-w-xl mb-10">
            Passionate engineering student focused on cloud computing,
            full-stack development, and creating clean digital experiences
            with modern technologies.
          </p>

          <div className="flex gap-4 flex-wrap">
            <a
              href="#projects"
              className="bg-black text-white px-7 py-4 rounded-2xl font-medium hover:scale-105 transition inline-block"
            >
              View Projects
            </a>

            <button className="border border-gray-300 px-7 py-4 rounded-2xl font-medium hover:bg-gray-100 transition">
              Download Resume
            </button>
          </div>
        </div>

        {/* Hero Card */}
        <div className="relative">
          <div className="bg-white border border-gray-200 rounded-[36px] p-10 shadow-sm">
            <div className="grid grid-cols-2 gap-5">
              <div className="bg-[#EEF2FF] rounded-3xl p-6 h-40 flex flex-col justify-between">
                <div className="text-sm text-gray-500">Focus</div>
                <div className="text-2xl font-semibold">
                  Cloud Computing
                </div>
              </div>

              <div className="bg-[#FCE7F3] rounded-3xl p-6 h-40 flex flex-col justify-between">
                <div className="text-sm text-gray-500">Experience</div>
                <div className="text-2xl font-semibold">
                  Full Stack Projects
                </div>
              </div>

              <div className="bg-[#ECFDF5] rounded-3xl p-6 h-40 flex flex-col justify-between">
                <div className="text-sm text-gray-500">Learning</div>
                <div className="text-2xl font-semibold">
                  AI & Development
                </div>
              </div>

              <div className="bg-[#F3F4F6] rounded-3xl p-6 h-40 flex flex-col justify-between">
                <div className="text-sm text-gray-500">Goal</div>
                <div className="text-2xl font-semibold">
                  Modern Solutions
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="max-w-7xl mx-auto px-6 py-20 border-t border-gray-200"
      >
        <div className="grid lg:grid-cols-2 gap-14">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-5">
              About Me
            </p>

            <h3 className="text-4xl font-bold mb-6 leading-tight">
              Simple. Modern.
              <br />
              Technology Driven.
            </h3>
          </div>

          <p className="text-lg text-gray-600 leading-9">
            I’m Shraddha Sharath, an engineering student passionate about
            cloud computing and modern web technologies. I enjoy building
            responsive applications, experimenting with clean UI design, and
            learning technologies that create meaningful digital experiences.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="max-w-7xl mx-auto px-6 py-20 border-t border-gray-200"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 mb-12">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-4">
              Skills
            </p>

            <h3 className="text-4xl font-bold">
              Technologies I Work With
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-5">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="px-6 py-4 bg-white rounded-2xl border border-gray-200 shadow-sm text-lg font-medium hover:-translate-y-1 transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="max-w-7xl mx-auto px-6 py-20 border-t border-gray-200"
      >
        <div className="mb-14">
          <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-4">
            Projects
          </p>

          <h3 className="text-4xl font-bold">
            Selected Work
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-gray-200 rounded-[28px] p-8 shadow-sm hover:-translate-y-2 transition block"
            >
              <div className="h-44 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 mb-6"></div>

              <h4 className="text-2xl font-semibold mb-4">
                {project.title}
              </h4>

              <p className="text-gray-600 leading-7">
                {project.desc}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="max-w-7xl mx-auto px-6 py-24 border-t border-gray-200"
      >
        <div className="bg-black text-white rounded-[40px] p-14 text-center">
          <p className="uppercase tracking-[0.3em] text-sm text-gray-400 mb-5">
            Contact
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Let’s Build Something.
          </h2>

          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-8 mb-10">
            Open to internships, collaborations, and opportunities in cloud
            computing and software development.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <a
              href="https://www.linkedin.com/in/shraddha-sharath-a956a6296/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black px-7 py-4 rounded-2xl font-semibold hover:scale-105 transition"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/shraddha800"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-700 px-7 py-4 rounded-2xl font-semibold hover:bg-white hover:text-black transition"
            >
              GitHub
            </a>

            <a
              href="mailto:shraddhasharath222@gmail.com"
              className="border border-gray-700 px-7 py-4 rounded-2xl font-semibold hover:bg-white hover:text-black transition"
            >
              Email
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-10 text-gray-500 text-sm">
        © 2026 Shraddha Sharath. Built with modern cloud-inspired design.
      </footer>
    </div>
  );
}
