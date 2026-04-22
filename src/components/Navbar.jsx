import { useState } from "react";

const Navbar = () => {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark(!dark);
    document.body.classList.toggle("dark");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">MySite</h2>

      <ul>
        <li>Home</li>
        <li>Features</li>
        <li>Reviews</li>
        <li>Contact</li>
      </ul>

      <button className="theme-btn" onClick={toggleTheme}>
        🌙
      </button>
    </nav>
  );
};

export default Navbar;