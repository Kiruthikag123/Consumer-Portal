import React from "react";
import { NavLink } from "react-router-dom";

const LinkRow = ({ to, children }) => (
  <NavLink to={to} style={({isActive}) => ({padding:"8px 12px", borderRadius:8, textDecoration:"none", color:isActive? "white": "var(--text)", background:isActive? "var(--accent)" : "transparent"})}>
    {children}
  </NavLink>
);

export default function Nav() {
  return (
    <nav className="nav">
      <LinkRow to="/home">Home</LinkRow>
      <LinkRow to="/search">Search Doctors</LinkRow>
      <LinkRow to="/my-appointments">My Appointments</LinkRow>
      <LinkRow to="/messages">Messages</LinkRow>
      <LinkRow to="/notifications">Notifications</LinkRow>
      <LinkRow to="/profile">Profile</LinkRow>
      <LinkRow to="/settings">Settings</LinkRow>
    </nav>
  );
}
