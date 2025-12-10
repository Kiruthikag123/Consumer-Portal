import React from "react";
import { Link } from "react-router-dom";

export default function DoctorCard({ doctor }) {
  return (
    <article className="doctor-card card" role="article" aria-label={`Doctor ${doctor.name}`}>
      <div className="doctor-avatar" aria-hidden>
        {doctor.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
      </div>

      <div className="doctor-info" style={{flex:1}}>
        <div className="name">{doctor.name}</div>
        <div className="meta">{doctor.speciality} • {doctor.experience} yrs</div>

        <div className="row" style={{marginTop:8, justifyContent:"space-between"}}>
          <div className="muted small">₹{doctor.fee} • {doctor.rating}⭐</div>

          <div>
            <Link to={`/doctor/${doctor.id}`} className="btn btn--ghost" style={{marginRight:8}}>View</Link>
            <Link to={`/book/${doctor.id}`} className="btn">Book</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
