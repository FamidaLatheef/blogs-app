import { useEffect, useState } from "react";
import BlogItem from "./BlogItem";

function BlogList() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => setBlogs(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ maxWidth: "800px", margin: "20px auto" }}>
      <h1>Blogs</h1>
      {blogs.map(blog => <BlogItem key={blog.id} blog={blog} />)}
    </div>
  );
}

export default BlogList;
