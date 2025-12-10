import React from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const onLogoClick = () => navigate("/home");

  return (
    <header className="header">
      <div style={{display:"flex", gap:12, alignItems:"center"}}>
        <div style={{cursor:"pointer"}} onClick={onLogoClick}>
          <div className="brand">Healthify</div>
          <div style={{fontSize:12, color:"var(--muted)"}}>Consumer Portal</div>
        </div>
      </div>

      <div className="header-right" style={{minWidth:240}}>
        <input className="input" placeholder="Search doctors or specialities..." aria-label="Search" />
      </div>
    </header>
  );
}
