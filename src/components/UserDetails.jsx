import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data))
      .catch(err => console.error(err));

    fetch(`https://jsonplaceholder.typicode.com/users/${id}/posts`)
      .then(res => res.json())
      .then(data => setBlogs(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: "800px", margin: "20px auto", padding: "20px" }}>
      <Link to="/users" style={{ textDecoration: "none", color: "#4a90e2" }}>← Back to Users</Link>
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Website: {user.website}</p>

      <h2>Blogs by {user.name}</h2>
      {blogs.map(blog => (
        <div key={blog.id}>
          <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
        </div>
      ))}
    </div>
  );
}

export default UserDetails;
