import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        
        <Link to="/" className="nav-brand">
          My Simple Blog
        </Link>
        
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/create" className="btn">Write a Post</Link>
        </div>
        
      </div>
    </nav>
  );
}

export default Navbar;
