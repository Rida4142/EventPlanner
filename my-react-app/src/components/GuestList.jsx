import React, { useState } from "react";

const GuestList = ({
  guests,
  toggleConfirm,
  toggleRsvp,
  removeGuest,
  enableEdit,
  updateGuest,
}) => {
  if (guests.length === 0) {
    return <h3>No guests added yet.</h3>;
  }

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Guest List</h2>

      {guests.map((guest) => (
        <div
          key={guest.id}
          className={`card ${guest.confirmed ? "confirmed" : ""}`}
        >
          {guest.isEditing ? (
            <EditGuestForm guest={guest} updateGuest={updateGuest} />
          ) : (
            <>
              <p><strong>{guest.name}</strong> ({guest.email})</p>
              <p>
                Confirmed: {guest.confirmed ? "Yes" : "No"}
              </p>
              <p>
                RSVP: {guest.rsvp ? (
                  <span className="badge going">Going</span>
                ) : (
                  <span className="badge not-going">Not Sure</span>
                )}
              </p>

              <button onClick={() => toggleConfirm(guest.id)}>Toggle Confirm</button>
              <button className="secondary" onClick={() => toggleRsvp(guest.id)} style={{ marginLeft: "10px" }}>
                Toggle RSVP
              </button>
              <button className="secondary" onClick={() => enableEdit(guest.id)} style={{ marginLeft: "10px" }}>
                Edit
              </button>
              <button className="danger" onClick={() => removeGuest(guest.id)} style={{ marginLeft: "10px" }}>
                Remove
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

const EditGuestForm = ({ guest, updateGuest }) => {
  const [name, setName] = useState(guest.name);
  const [email, setEmail] = useState(guest.email);

  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} style={{ marginRight: "8px" }} />
      <input value={email} onChange={(e) => setEmail(e.target.value)} style={{ marginRight: "8px" }} />
      <button onClick={() => updateGuest(guest.id, { name, email })}>Save</button>
    </div>
  );
};

export default GuestList;
