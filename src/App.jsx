import { useState } from "react";
import Header from "./components/Header";
import NavBar from "./components/NavBar";
import SearchBar from "./components/SearchBar";
import ProjectForm from "./components/ProjectForm";
import ProjectList from "./components/ProjectList";
import projectsData from "./data/projects";
import "./App.css";

function App() {
  // all projects (starts with some sample ones)
  const [projects, setProjects] = useState(projectsData);

  // what the user typed in the search bar
  const [search, setSearch] = useState("");

  // toggle the "add project" form
  const [showForm, setShowForm] = useState(false);

  // add a new project to the list
  function handleAddProject(newProject) {
    // give it a simple id based on timestamp
    const projectWithId = { ...newProject, id: Date.now() };
    setProjects([projectWithId, ...projects]);
    setShowForm(false);
  }

  // filter the projects based on what was typed
  // checks both name and about (description)
  const filteredProjects = projects.filter((p) => {
    const term = search.toLowerCase();
    return (
      p.name.toLowerCase().includes(term) ||
      p.about.toLowerCase().includes(term)
    );
  });

  return (
    <div className="app">
      <Header />
      <NavBar onAddClick={() => setShowForm(!showForm)} showForm={showForm} />

      {showForm && <ProjectForm onAddProject={handleAddProject} />}

      <SearchBar search={search} setSearch={setSearch} />

      <ProjectList projects={filteredProjects} />
    </div>
  );
}

export default App;
