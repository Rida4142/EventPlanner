import React, { useState } from "react";

const GuestForm = ({ addGuest }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Please enter both name and email");
      return;
    }

    addGuest({ name, email });

    setName("");
    setEmail("");
  };

  return (
    <form onSubmit={submitHandler} className="card" style={{ marginBottom: "20px" }}>
      <h3>Add New Guest</h3>

      <input
        type="text"
        placeholder="Guest Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Guest Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">Add Guest</button>
    </form>
  );
};

export default GuestForm;
