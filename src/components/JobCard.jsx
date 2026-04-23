function JobCard({ job }) {
  return (
    <div className={`card ${job.featured ? "featured" : ""}`}>
      
      <h3>{job.company}</h3>

      {/* CONDITIONAL BADGES */}
      <div>
        {job.new && <span className="badge new">NEW!</span>}
        {job.featured && <span className="badge featured">FEATURED</span>}
      </div>

      <h2>{job.position}</h2>

      <p>
        {job.postedAt} • {job.contract} • {job.location}
      </p>

    
      <div className="skills">
        {[...job.languages, ...job.tools].map((item, index) => (
          <span key={index} className="skill">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default JobCard;