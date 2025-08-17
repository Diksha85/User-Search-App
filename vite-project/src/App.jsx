import React, { useEffect, useState } from "react";
import UserList from "./components/UserList";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch users!");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setFilteredUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.trim() === "") {
      setFilteredUsers(users);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      const filtered = users.filter((user) =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredUsers(filtered);
    } else if (e.key === "Escape") {
      setSearchQuery("");
      setFilteredUsers(users);
    }
  };

  return (
    <div className="app">
      <h1>User Search App</h1>

     <div className="search-box">
  <input
    type="text"
    placeholder="Search user by name..."
    value={searchQuery}
    onChange={handleInputChange}
    onKeyDown={handleKeyDown}
  />
  <span className="search-icon">🔍</span>
</div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      <UserList users={filteredUsers} loading={loading} />
    </div>
  );
}

export default App;
