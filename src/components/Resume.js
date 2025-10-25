import React from "react";

function Resume({ userData, setUserData }) {
  return (
    <div>
      <h2>Resume</h2>
      <input
        type="text"
        placeholder="Enter resume link"
        value={userData.resume}
        onChange={(e) => setUserData({ ...userData, resume: e.target.value })}
      />
      {userData.resume && (
        <p>
          <a href={userData.resume} target="_blank" rel="noreferrer">View Resume</a>
        </p>
      )}
    </div>
  );
}

export default Resume;
