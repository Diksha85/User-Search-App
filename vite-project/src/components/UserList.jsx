import React from "react";
import UserCard from "./UserCard";
import "../App.css";

function UserList({ users, loading }) {
  if (!loading && users.length === 0) {
    return <p>No users found.</p>;
  }

  return (
    <div className="user-list">
      {users.map((user) => (
        <UserCard
          key={user.id}
          name={user.name}
          email={user.email}
          phone={user.phone}
        />
      ))}
    </div>
  );
}

export default UserList;
