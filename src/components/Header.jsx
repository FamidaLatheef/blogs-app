import { Link } from "react-router-dom";

function Header() {
  return (
    <nav style={{ padding: "10px", backgroundColor: "#4a90e2", color: "white" }}>
      <Link to="/" style={{ margin: "10px", color: "white" }}>Blogs</Link>
      <Link to="/users" style={{ margin: "10px", color: "white" }}>Users</Link>
    </nav>
  );
}

export default Header;
