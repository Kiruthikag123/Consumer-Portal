import React from "react";
import { Link } from "react-router-dom";

const fakeAppointments = [
  { id: "a1", doctor: "Dr. Asha Menon", date: "2025-12-12", time: "09:00", status: "Confirmed" },
  { id: "a2", doctor: "Dr. Karan Shah", date: "2025-12-20", time: "11:00", status: "Pending" },
];

export default function MyAppointments(){
  return (
    <div>
      <h2 className="h1">My Appointments</h2>
      <div className="list" style={{marginTop:12}}>
        {fakeAppointments.map(a => (
          <div className="card" key={a.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <div style={{fontWeight:600}}>{a.doctor}</div>
              <div className="muted">{a.date} • {a.time}</div>
            </div>
            <div style={{textAlign:"right"}}>
              <div className="muted small">{a.status}</div>
              <div style={{marginTop:8}}>
                <Link to={`/doctor/d1`} className="btn btn--ghost" style={{marginRight:8}}>Details</Link>
                <button className="btn">Join</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
