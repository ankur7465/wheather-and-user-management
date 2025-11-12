import React, { useEffect, useState } from "react";

export default function UserManagement() {
  const [data, setData] = useState([]); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setsearch] = useState(""); // ✅ fixed

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!res.ok) throw new Error("Failed to fetch user data");
      const users = await res.json();
      setData(users);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredData = data.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="loading">Loading users...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="user-container" style={{ padding: "20px" }}>
      <h2>👥 User Management System</h2>

      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setsearch(e.target.value)}
        style={{
          padding: "8px",
          width: "250px",
          marginBottom: "15px",
          borderRadius: "6px",
          border: "1px solid #ccc"
        }}
      />

      {filteredData.length === 0 ? (
        <p>No users found</p>
      ) : (
        <ul>
          {filteredData.map((user) => (
            <li key={user.id} style={{ marginBottom: "10px" }}>
              <strong>👤 {user.name}</strong> <br />
              📧 {user.email} <br />
              📍 {user.address.city}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
