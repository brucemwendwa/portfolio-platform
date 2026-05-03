import { useState } from "react";

function ProjectForm({ onAddProject }) {
  // keep all the form fields in one object - easier than separate states
  const [formData, setFormData] = useState({
    name: "",
    about: "",
    technologies: "",
    image: "",
    link: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    // basic check - name and about are required
    if (!formData.name || !formData.about) {
      alert("Please fill in at least the name and description.");
      return;
    }

    // turn the comma separated tech list into an array
    const techArray = formData.technologies
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t !== "");

    const newProject = {
      name: formData.name,
      about: formData.about,
      technologies: techArray,
      // fallback image if user didnt provide one
      image:
        formData.image ||
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80",
      link: formData.link || "#",
    };

    onAddProject(newProject);

    // clear the form
    setFormData({
      name: "",
      about: "",
      technologies: "",
      image: "",
      link: "",
    });
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <h2>Add a New Project</h2>

      <input
        type="text"
        name="name"
        placeholder="Project name"
        value={formData.name}
        onChange={handleChange}
      />

      <textarea
        name="about"
        placeholder="What is this project about?"
        value={formData.about}
        onChange={handleChange}
        rows="3"
      />

      <input
        type="text"
        name="technologies"
        placeholder="Technologies (comma separated, e.g. React, CSS)"
        value={formData.technologies}
        onChange={handleChange}
      />

      <input
        type="text"
        name="image"
        placeholder="Image URL (optional)"
        value={formData.image}
        onChange={handleChange}
      />

      <input
        type="text"
        name="link"
        placeholder="Project link (optional)"
        value={formData.link}
        onChange={handleChange}
      />

      <button type="submit">Add Project</button>
    </form>
  );
}

export default ProjectForm;
