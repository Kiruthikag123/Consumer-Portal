import React from "react";

export default function Notifications(){
  const items = [
    { id:"n1", text:"Your appointment with Dr. Asha on 12 Dec is confirmed." },
    { id:"n2", text:"New message from clinic support." }
  ];

  return (
    <div>
      <h2 className="h1">Notifications</h2>
      <div className="list" style={{marginTop:12}}>
        {items.map(i => <div key={i.id} className="card">{i.text}</div>)}
      </div>
    </div>
  );
}
