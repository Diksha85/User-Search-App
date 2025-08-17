import React from "react";
import "../App.css";

function UserCard({ name, email, phone }) {
  return (
    <div className="user-card">
      <h3>{name}</h3>
      <p>📧 {email}</p>
      <p>📞 {phone}</p>
    </div>
  );
}

export default UserCard;
