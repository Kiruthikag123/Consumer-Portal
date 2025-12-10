import React, { useState, useMemo } from "react";
import { Helmet } from "react-helmet";
import doctors from "../data/mockDoctors";
import DoctorCard from "../components/DoctorCard";

export default function Search(){
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return doctors;
    return doctors.filter(d =>
      d.name.toLowerCase().includes(term) ||
      d.speciality.toLowerCase().includes(term)
    );
  }, [q]);

  return (
    <div>
      <Helmet>
        <title>Search | Healthify</title>
        <meta name="description" content="Search doctors by name or speciality" />
      </Helmet>

      <div className="card" style={{marginBottom:12}}>
        <h2>Search doctors</h2>
        <div className="form-inline" style={{marginTop:8}}>
          <input className="input" placeholder="Search by name or speciality" value={q} onChange={e=>setQ(e.target.value)} />
        </div>
      </div>

      <div>
        {results.length===0 ? (
          <div className="card">No results. Try another search.</div>
        ) : (
          <div className="list">
            {results.map(d => <DoctorCard key={d.id} doctor={d} />)}
          </div>
        )}
      </div>
    </div>
  );
}
