import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import doctors from "../data/mockDoctors";
import { Helmet } from "react-helmet";

export default function BookAppointment(){
  const { id } = useParams();
  const navigate = useNavigate();
  const doc = doctors.find(d => d.id === id) || doctors[0];

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    // mock booking — show alert and redirect
    alert(`Booked with ${doc.name} on ${date} ${time}`);
    navigate("/my-appointments");
  };

  return (
    <div style={{maxWidth:720}}>
      <Helmet>
        <title>Book Appointment | Healthify</title>
      </Helmet>

      <div className="card">
        <h2>Book appointment — {doc.name}</h2>
        <form onSubmit={onSubmit}>
          <div className="form-row">
            <label>Date</label>
            <input className="input" type="date" value={date} onChange={e=>setDate(e.target.value)} required />
          </div>
          <div className="form-row">
            <label>Time</label>
            <input className="input" type="time" value={time} onChange={e=>setTime(e.target.value)} required />
          </div>
          <div className="form-row">
            <label>Notes (optional)</label>
            <textarea className="input" rows="3" value={notes} onChange={e=>setNotes(e.target.value)} />
          </div>
          <div style={{display:"flex",gap:8}}>
            <button className="btn" type="submit">Confirm Booking</button>
            <button type="button" className="btn btn--ghost" onClick={()=>navigate(-1)}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
