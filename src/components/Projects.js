import React, { useState } from "react";

function Projects({ userData, setUserData }) {
  const [project, setProject] = useState({ title: "", description: "" });

  const addProject = () => {
    setUserData({
      ...userData,
      projects: [...userData.projects, project],
    });
    setProject({ title: "", description: "" });
  };

  return (
    <div>
      <h2>Projects</h2>
      <input
        type="text"
        placeholder="Project Title"
        value={project.title}
        onChange={(e) => setProject({ ...project, title: e.target.value })}
      />
      <input
        type="text"
        placeholder="Description"
        value={project.description}
        onChange={(e) => setProject({ ...project, description: e.target.value })}
      />
      <button onClick={addProject}>Add Project</button>

      <h3>Your Projects:</h3>
      <ul>
        {userData.projects.map((p, i) => (
          <li key={i}><b>{p.title}</b>: {p.description}</li>
        ))}
      </ul>
    </div>
  );
}

export default Projects;
