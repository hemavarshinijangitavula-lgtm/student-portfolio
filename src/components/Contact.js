import React from "react";

function Contact({ userData, setUserData }) {
  const handleChange = (e) => {
    setUserData({
      ...userData,
      contact: { ...userData.contact, [e.target.name]: e.target.value },
    });
  };

  return (
    <div>
      <h2>Contact</h2>
      <input
        type="text"
        name="email"
        placeholder="Email"
        value={userData.contact.email}
        onChange={handleChange}
      />
      <input
        type="text"
        name="linkedin"
        placeholder="LinkedIn"
        value={userData.contact.linkedin}
        onChange={handleChange}
      />
      <input
        type="text"
        name="github"
        placeholder="GitHub"
        value={userData.contact.github}
        onChange={handleChange}
      />

      <h3>Preview:</h3>
      <p>Email: {userData.contact.email}</p>
      <p>LinkedIn: {userData.contact.linkedin}</p>
      <p>GitHub: {userData.contact.github}</p>
    </div>
  );
}

export default Contact;
