import { Link } from "react-router-dom";
import './NavBar.css';


const NavBar = () => {
  return (
    <nav className="NavBar">
      <div className="LogoContainer">
        <Link to="/" className="LogoLink">
          
          <span className="LogoText">GameStore</span>
        </Link>
      </div>

      <ul className="Menu">
        <li className="List"><Link to="/">Home</Link></li>
        <li className="List"><Link to="/library">Library</Link></li>
        <li className="List"><Link to="/about">About</Link></li>
      </ul>
    </nav>
  );
};

export default NavBar;
