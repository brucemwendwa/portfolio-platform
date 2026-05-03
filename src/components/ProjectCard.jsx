function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <img src={project.image} alt={project.name} />
      <div className="card-body">
        <h3>{project.name}</h3>
        <p>{project.about}</p>
        <div className="tech-tags">
          {project.technologies.map((tech, i) => (
            <span key={i} className="tag">
              {tech}
            </span>
          ))}
        </div>
        <a href={project.link} target="_blank" rel="noreferrer">
          View Project →
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;
