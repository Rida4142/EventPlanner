import React, { useState, useEffect } from "react";
import GuestForm from "./components/GuestForm";
import GuestList from "./components/GuestList";

const App = () => {
  const [guests, setGuests] = useState([]);

  const totalGuests = guests.length;
  const confirmed = guests.filter(g => g.confirmed).length;
  const unconfirmed = totalGuests - confirmed;

  useEffect(() => {
    console.log("Guest list updated:", guests);
  }, [guests]);

  const addGuest = (guest) => {
    const newGuest = {
      id: Date.now(),
      name: guest.name,
      email: guest.email,
      confirmed: false,
      rsvp: false,
      isEditing: false
    };
    setGuests([...guests, newGuest]);
  };

  const toggleConfirm = (id) => {
    setGuests(
      guests.map(g =>
        g.id === id ? { ...g, confirmed: !g.confirmed } : g
      )
    );
  };

  const toggleRsvp = (id) => {
    setGuests(
      guests.map(g =>
        g.id === id ? { ...g, rsvp: !g.rsvp } : g
      )
    );
  };

  const removeGuest = (id) => {
    setGuests(guests.filter(g => g.id !== id));
  };

  const enableEdit = (id) => {
    setGuests(
      guests.map(g =>
        g.id === id ? { ...g, isEditing: true } : g
      )
    );
  };

  const updateGuest = (id, updatedData) => {
    setGuests(
      guests.map(g =>
        g.id === id ? { ...g, ...updatedData, isEditing: false } : g
      )
    );
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", paddingBottom: "50px" }}>
      <h1>Event Planner App</h1>

      <GuestForm addGuest={addGuest} />

      <div style={{ marginTop: "20px" }}>
        <h3>RSVP Summary</h3>
        <p>Total Guests: {totalGuests}</p>
        <p>Confirmed: {confirmed}</p>
        <p>Unconfirmed: {unconfirmed}</p>
      </div>

      <GuestList
        guests={guests}
        toggleConfirm={toggleConfirm}
        toggleRsvp={toggleRsvp}
        removeGuest={removeGuest}
        enableEdit={enableEdit}
        updateGuest={updateGuest}
      />
    </div>
  );
};

export default App;
