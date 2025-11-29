import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function BlogDetails() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [author, setAuthor] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => res.json())
      .then(data => {
        setBlog(data);
        return fetch(`https://jsonplaceholder.typicode.com/users/${data.userId}`);
      })
      .then(res => res.json())
      .then(user => setAuthor(user))
      .catch(err => console.error(err));
  }, [id]);

  if (!blog || !author) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: "800px", margin: "20px auto", padding: "20px" }}>
      <Link to="/" style={{ textDecoration: "none", color: "#4a90e2" }}>← Back to Blogs</Link>
      <h1>{blog.title}</h1>
      <p>{blog.body}</p>
      <small>By: {author.name}</small>
    </div>
  );
}

export default BlogDetails;
