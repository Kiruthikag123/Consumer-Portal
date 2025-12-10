import React from "react";
import { useParams, Link } from "react-router-dom";
import doctors from "../data/mockDoctors";
import { Helmet } from "react-helmet";

export default function DoctorDetails(){
  const { id } = useParams();
  const doc = doctors.find(d => d.id === id) || doctors[0];

  return (
    <div>
      <Helmet>
        <title>{doc.name} | Healthify</title>
        <meta name="description" content={`${doc.name} - ${doc.speciality}`} />
      </Helmet>

      <div className="card" style={{marginBottom:12}}>
        <div style={{display:"flex",gap:12,alignItems:"center"}}>
          <div style={{width:84,height:84,borderRadius:12,background:"#f2fbff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700}}>
            {doc.name.split(" ").map(n=>n[0]).slice(0,2).join("")}
          </div>

          <div>
            <h2 style={{margin:0}}>{doc.name}</h2>
            <div className="muted">{doc.speciality} • {doc.experience} yrs</div>
            <div style={{marginTop:8}} className="muted small">₹{doc.fee} • {doc.rating}⭐ • Consult online / in-clinic</div>
          </div>

          <div style={{marginLeft:"auto"}}>
            <Link to={`/book/${doc.id}`} className="btn">Book Appointment</Link>
          </div>
        </div>
      </div>

      <div className="grid" style={{gap:12}}>
        <div className="card">
          <h3>About</h3>
          <p className="muted">{doc.description}</p>
        </div>
        <div className="card">
          <h3>Timings</h3>
          <p className="muted">Mon - Sat • 9:00 AM - 2:00 PM</p>
        </div>
      </div>
    </div>
  );
}
