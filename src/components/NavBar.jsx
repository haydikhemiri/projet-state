import React from "react";

function NavBar(props) {
  return (
    <nav className="navbar navbar-light bg-light border-bottom shadow-sm">
      <div className="container-fluid">
        <span className="navbar-brand mb-0 h1 d-flex align-items-center">
          <span className="me-2">🧮</span>
          Check React State {props.year}
        </span>
      </div>
    </nav>
  );
}

export default NavBar;
