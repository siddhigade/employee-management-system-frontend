import React from "react";
import { NavLink } from "react-router-dom";

function HeaderComponent() {
  return (
    <header>
      <nav className="navbar navbar-dark bg-dark px-3">
        <div>
          <span className="navbar-brand mb-0 h1">
            Employee Management System
          </span>
        </div>

        
      </nav>
    </header>
  );
}

export default HeaderComponent;