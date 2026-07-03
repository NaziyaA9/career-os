import {
    FaHome,
    FaBriefcase,
    FaCode,
    FaLaptopCode,
    FaFileAlt,
    FaCalendarAlt,
    FaChartBar,
    FaCog
} from "react-icons/fa";

import { NavLink } from "react-router-dom";
import "../styles/sidebar.css";

export default function Sidebar(){

    return(

        <div className="sidebar">

            <h1>CareerOS</h1>

            <NavLink to="/">
                <FaHome/>
                Dashboard
            </NavLink>

            <NavLink to="/internships">
                <FaBriefcase/>
                Internships
            </NavLink>

            <NavLink to="/skills">
                <FaCode/>
                Skills
            </NavLink>

            <NavLink to="/dsa">
                <FaLaptopCode/>
                DSA
            </NavLink>

            <NavLink to="/resume">
                <FaFileAlt/>
                Resume
            </NavLink>

        </div>

    )

}