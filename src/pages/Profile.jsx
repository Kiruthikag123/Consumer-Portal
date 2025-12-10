import React from "react";

export default function Profile(){
  const user = { name: "Kiruthika G", email: "kiruthika@example.com", phone: "+91 98xxxx" };
  return (
    <div style={{maxWidth:720}}>
      <div className="card">
        <h2 className="h1">Profile</h2>
        <div style={{marginTop:8}}>
          <div><strong>Name:</strong> {user.name}</div>
          <div className="muted" style={{marginTop:6}}><strong>Email:</strong> {user.email}</div>
          <div className="muted" style={{marginTop:6}}><strong>Phone:</strong> {user.phone}</div>
        </div>
      </div>
    </div>
  );
}
