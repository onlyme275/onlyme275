
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="flex items-center justify-between px-8 py-6">
        <h1 className="text-2xl font-bold text-cyan-400">
          XITIZ.
        </h1>

        <div className="flex gap-6 text-gray-300">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-cyan-400">
          Cyber Security | Ethical Hacking | Developer
        </p>

        <h2 className="text-5xl font-bold md:text-7xl">
          Hi, I'm Xitiz.
        </h2>

        <p className="mt-6 max-w-xl text-lg text-gray-400">
          I explore cybersecurity, build software,
          and learn how technology works under the hood.
        </p>

        <a
          href="#about"
          className="mt-8 rounded-lg bg-cyan-500 px-7 py-3 font-semibold text-black hover:bg-cyan-400"
        >
          Explore More
        </a>
      </section>

      <section id="about" className="mx-auto max-w-3xl px-8 py-16">
        <h2 className="mb-4 text-3xl font-bold text-cyan-400">
          About Me
        </h2>
        <p className="text-gray-300">
          I'm interested in cybersecurity, ethical hacking,
          Linux, programming, and building real-world projects.
        </p>
      </section>

      <section id="skills" className="mx-auto max-w-3xl px-8 py-16">
        <h2 className="mb-6 text-3xl font-bold text-cyan-400">
          My Interests
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {["Cybersecurity", "Ethical Hacking", "Linux",
            "C++", "Python", "Web Development"].map((skill) => (
            <div
              key={skill}
              className="rounded-lg border border-slate-700 p-5 text-center"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="py-16 text-center">
        <h2 className="text-3xl font-bold text-cyan-400">
          Contact
        </h2>
        <a
          href="https://github.com/onlyme275"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block text-gray-300 underline"
        >
          GitHub Profile
        </a>
      </section>

      <footer className="border-t border-slate-800 py-6 text-center text-gray-500">
        © 2026 Xitiz. Built with Next.js.
      </footer>
    </main>
  );
}
