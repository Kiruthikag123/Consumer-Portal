import React from "react";

export default function Settings(){
  return (
    <div style={{maxWidth:720}}>
      <div className="card">
        <h2 className="h1">Settings</h2>
        <div style={{marginTop:12}}>
          <label className="row" style={{alignItems:"center",justifyContent:"space-between"}}>
            <span>Push notifications</span>
            <input type="checkbox" />
          </label>
          <label className="row" style={{alignItems:"center",justifyContent:"space-between", marginTop:8}}>
            <span>Email updates</span>
            <input type="checkbox" defaultChecked />
          </label>
        </div>
      </div>
    </div>
  );
}
