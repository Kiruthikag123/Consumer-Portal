import React from "react";
import { Helmet } from "react-helmet";
import DoctorCard from "../components/DoctorCard";
import doctors from "../data/mockDoctors";

export default function Home(){
  const top = doctors.slice(0,3);
  return (
    <div>
      <Helmet>
        <title>Home | Healthify</title>
        <meta name="description" content="Healthify - search and book doctors" />
      </Helmet>

      <section className="card" style={{marginBottom:16}}>
        <h2 className="h1">Find doctors & services</h2>
        <p className="muted">Search by speciality, name or symptoms</p>
      </section>

      <section style={{marginBottom:16}}>
        <h3 style={{margin:"6px 0"}}>Top doctors near you</h3>
        <div className="list">
          {top.map(d => <DoctorCard key={d.id} doctor={d} />)}
        </div>
      </section>

      <section className="card">
        <h3>Quick actions</h3>
        <div className="row" style={{marginTop:10}}>
          <button className="btn">Book a Doctor</button>
          <button className="btn btn--ghost">View Appointments</button>
          <button className="btn btn--ghost">Messages</button>
        </div>
      </section>
    </div>
  );
}
