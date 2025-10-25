import React, { useState } from "react";

function Education({ userData, setUserData }) {
  const [edu, setEdu] = useState({ degree: "", school: "", year: "" });

  const addEducation = () => {
    setUserData({
      ...userData,
      education: [...userData.education, edu],
    });
    setEdu({ degree: "", school: "", year: "" });
  };

  return (
    <div>
      <h2>Education</h2>
      <input
        type="text"
        placeholder="Degree"
        value={edu.degree}
        onChange={(e) => setEdu({ ...edu, degree: e.target.value })}
      />
      <input
        type="text"
        placeholder="School"
        value={edu.school}
        onChange={(e) => setEdu({ ...edu, school: e.target.value })}
      />
      <input
        type="text"
        placeholder="Year"
        value={edu.year}
        onChange={(e) => setEdu({ ...edu, year: e.target.value })}
      />
      <button onClick={addEducation}>Add</button>

      <h3>Your Education:</h3>
      <ul>
        {userData.education.map((e, i) => (
          <li key={i}>{e.degree} - {e.school} ({e.year})</li>
        ))}
      </ul>
    </div>
  );
}

export default Education;
