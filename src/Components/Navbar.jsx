import { useState } from "react";
import './Navbar.css'
export function Navbar() {
    const [showSidebar, setshowSidebar] = useState(false);


    return (
        <section className="main">
            <div className="navbar">
                <div className="logo">Travel.CO</div>
                <ul>
                    <li>HOME</li>
                    <li>BLOG</li>
                    <li>CONTACTS</li>
                    <li>PAGE 1</li>
                    <li>PAGE 3</li>
                </ul>
                <div
                    className="menu-icon"
                    onClick={() => setshowSidebar(!showSidebar)}
                >
                    ☰
                </div>
            </div>

            <div className={showSidebar ? "sidebar active" : "sidebar"}>
                <ul>
                    <li>HOME</li>
                    <li>BLOG</li>
                    <li>CONTACTS</li>
                    <li>PAGE 1</li>
                    <li>PAGE 3</li>
                </ul>
            </div>
        </section>
    )
}