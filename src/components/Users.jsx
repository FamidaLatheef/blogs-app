import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ maxWidth: "800px", margin: "20px auto" }}>
      <h1>Users</h1>
      {users.map(user => (
        <div key={user.id} style={{ border: "1px solid #ccc", margin: "10px 0", padding: "10px", borderRadius: "5px" }}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <Link to={`/user/${user.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default Users;
