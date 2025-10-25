import React from "react";

function About({ userData, setUserData }) {
  return (
    <div>
      <h2>About Me</h2>
      <textarea
        placeholder="Write something about yourself..."
        value={userData.about}
        onChange={(e) => setUserData({ ...userData, about: e.target.value })}
        rows={5}
        cols={50}
      />
      <p><strong>Preview:</strong> {userData.about}</p>
    </div>
  );
}

export default About;
