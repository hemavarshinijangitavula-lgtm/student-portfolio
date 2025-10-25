import React, { useState } from "react";

function Skills({ userData, setUserData }) {
  const [skill, setSkill] = useState("");

  const addSkill = () => {
    if (skill.trim() !== "") {
      setUserData({ ...userData, skills: [...userData.skills, skill] });
      setSkill("");
    }
  };

  return (
    <div>
      <h2>Skills</h2>
      <input
        type="text"
        placeholder="Enter skill"
        value={skill}
        onChange={(e) => setSkill(e.target.value)}
      />
      <button onClick={addSkill}>Add Skill</button>

      <ul>
        {userData.skills.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

export default Skills;
