const projects = [
  {
    title: "Landing Page",
    desc: "Modern responsive landing page built using React",
  },
  {
    title: "Todo App",
    desc: "Task management app with local storage",
  },
  {
    title: "Weather App",
    desc: "Shows real-time weather data using API",
  },
];

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="grid">
        {projects.map((p, index) => (
          <div key={index} className="card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;