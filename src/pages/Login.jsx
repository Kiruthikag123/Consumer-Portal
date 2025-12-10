import React from "react";
import { Helmet } from "react-helmet";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    // mock login
    navigate("/home");
  };

  return (
    <div style={{maxWidth:420, margin:"28px auto"}}>
      <Helmet>
        <title>Login | Healthify</title>
        <meta name="description" content="Login to Healthify consumer portal" />
      </Helmet>

      <div className="card">
        <h2 className="h1">Welcome back</h2>
        <p className="muted">Login to access your appointments</p>

        <form onSubmit={onSubmit} style={{marginTop:12}}>
          <div className="form-row">
            <label>Email</label>
            <input className="input" placeholder="you@example.com" required />
          </div>
          <div className="form-row">
            <label>Password</label>
            <input className="input" type="password" placeholder="••••••" required />
          </div>

          <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
            <button className="btn" type="submit">Login</button>
            <button type="button" className="btn btn--ghost" onClick={()=>navigate("/home")}>Continue as guest</button>
          </div>
        </form>
      </div>
    </div>
  );
}
