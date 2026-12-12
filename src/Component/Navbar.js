import React from "react";
import { NavLink } from "react-router";
import './Navbar.css'
import User from "./User";
 function Navbar(){



  return <div className="abc">
   <nav>
     
      <NavLink className="id1" to="/" end>Home</NavLink>
      <NavLink className="id1" to="/about" end>About</NavLink>
      <NavLink className="id1" to="/project">Project</NavLink>
      <NavLink className="id1" to="/contact">Contact</NavLink>
      <NavLink className="id1" to="/user/name">User</NavLink>
    </nav>
  </div>
 }

 export default Navbar;