import React, { useState, useEffect } from "react";

function ExampleUseEffect() {
  const [users, setUsers] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);

  // Fetch dummy users on component mount
  useEffect(() => {
    const dummyUsers = [
      { id: 1, name: "John Doe", email: "john@example.com" },
      { id: 2, name: "Jane Smith", email: "jane@example.com" },
      { id: 3, name: "Alice Johnson", email: "alice@example.com" },
      { id: 4, name: "Bob Brown", email: "bob@example.com" },
    ];
    setUsers(dummyUsers);
    setFilteredUsers(dummyUsers); // Initialize filtered users
  }, []);

  // Filter users whenever searchText changes
  useEffect(() => {
    const filtered = users.filter((user) =>
      user.name.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [searchText, users]); // Dependency array ensures this runs when searchText or users changes

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>User List</h1>
      <input
        type="text"
        placeholder="Search users..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)} // Update searchText state
        style={{ padding: "10px", marginBottom: "20px", width: "100%" }}
      />
      {filteredUsers.length > 0 ? (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {filteredUsers.map((user) => (
            <li
              key={user.id}
              style={{
                border: "1px solid #ddd",
                padding: "10px",
                borderRadius: "5px",
                marginBottom: "10px",
              }}
            >
              <strong>Name:</strong> {user.name} <br />
              <strong>Email:</strong> {user.email}
            </li>
          ))}
        </ul>
      ) : (
        <p>No users found.</p>
      )}
    </div>
  );
}

export default ExampleUseEffect;