import React from "react";

function Home({ userData, setUserData }) {
  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <h1>Enter Your Home Details</h1>
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={userData.name}
        onChange={handleChange}
      />
      <input
        type="text"
        name="title"
        placeholder="Your Title (e.g. Web Developer)"
        value={userData.title}
        onChange={handleChange}
      />
      <p><strong>Preview:</strong></p>
      <h2>{userData.name}</h2>
      <h3>{userData.title}</h3>
    </div>
  );
}

export default Home;
