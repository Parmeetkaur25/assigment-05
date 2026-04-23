const skills = ["HTML", "CSS", "JavaScript", "React", "Git", "GitHub"];

function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="grid">
        {skills.map((skill, i) => (
          <div key={i} className="skill">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;