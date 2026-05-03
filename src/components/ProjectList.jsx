import ProjectCard from "./ProjectCard";

function ProjectList({ projects }) {
  // show a friendly message if nothing matches the search
  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <p>No projects found. Try a different search!</p>
      </div>
    );
  }

  return (
    <div className="project-list">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}

export default ProjectList;
