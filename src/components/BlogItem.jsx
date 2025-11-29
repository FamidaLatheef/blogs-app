import { Link } from "react-router-dom";

function BlogItem({ blog }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0", borderRadius: "5px" }}>
      <h3>{blog.title}</h3>
      <p>{blog.body.substring(0, 100)}...</p>
      <Link to={`/blog/${blog.id}`}>View</Link>
    </div>
  );
}

export default BlogItem;
