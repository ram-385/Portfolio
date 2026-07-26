import { useState } from "react"
import React from 'react'
import navLinks from "./NavLinks.js"
import { NavLink } from 'react-router-dom'
import './NavBar.css'

function NavBar() {
    return (
        <div className="NavBar">
            <div className="LeftSideNavBar">
                <h1>
                    Ram <span>Gautam</span>
                </h1>
            </div>

            <ul className="RightSideNavBar">
                {navLinks.map((item) => (
                    <li key={item.path}>
                        <NavLink to={item.path}>
                            {item.label}
                        </NavLink>
                    </li>
                ))}

                <li>
                    <NavLink to="/contact" className="Contact-btn">
                        Contact Me
                    </NavLink>
                </li>
            </ul>
        </div>
    )
}
export default NavBar