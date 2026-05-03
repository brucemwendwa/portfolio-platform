function NavBar({ onAddClick, showForm }) {
  return (
    <nav className="navbar">
      <ul>
        <li>Home</li>
        <li>Projects</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
      <button className="add-btn" onClick={onAddClick}>
        {showForm ? "Close Form" : "+ Add Project"}
      </button>
    </nav>
  );
}

export default NavBar;
