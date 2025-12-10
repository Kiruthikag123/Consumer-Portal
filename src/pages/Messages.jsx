import React from "react";

const threads = [
  { id:"m1", name:"Dr. Asha Menon", preview:"Please share your latest vitals", unread:1 },
  { id:"m2", name:"Clinic Support", preview:"Your booking is confirmed", unread:0 }
];

export default function Messages(){
  return (
    <div>
      <h2 className="h1">Messages</h2>
      <div className="list" style={{marginTop:12}}>
        {threads.map(t => (
          <div key={t.id} className="card" style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <div style={{fontWeight:600}}>{t.name}</div>
              <div className="muted">{t.preview}</div>
            </div>
            <div className="muted small">{t.unread ? `${t.unread} new` : ""}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
