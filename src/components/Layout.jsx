import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import "../styles/layout.css";

export default function Layout(){

    return(

        <div className="layout">

            <Sidebar/>

            <div className="main">

                <Navbar/>

                <Outlet/>

            </div>

        </div>

    )

}