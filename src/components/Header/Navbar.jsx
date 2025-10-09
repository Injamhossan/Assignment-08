 import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {

    const navLinks = (
        <>
            <li>
                <NavLink 
                    to='/' 
                    className={({ isActive }) => 
                        `bg-gradient-to-b from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent relative ${
                            isActive ? 'after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#632EE3]' : ''
                        }`
                    }
                >
                    Home
                </NavLink>
            </li>
            <li>
                <NavLink 
                    to='/apps' 
                    className={({ isActive }) => 
                        `bg-gradient-to-b from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent relative ${
                            isActive ? 'after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#632EE3]' : ''
                        }`
                    }
                >
                    Apps
                </NavLink>
            </li>
            <li>
                <NavLink 
                    to='/installation' 
                    className={({ isActive }) => 
                        `bg-gradient-to-b from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent relative ${
                            isActive ? 'after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#632EE3]' : ''
                        }`
                    }
                >
                    Installation
                </NavLink>
            </li>
        </>
    );

    return (
        <div className="bg-white shadow-sm py-2">
            <div className="navbar max-w-[1750px] mx-auto">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden text-[#632EE3]">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor" 
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16"
                                />
                            </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
                        >
                            {navLinks}
                        </ul>
                    </div>
                    <Link to="/" className="flex items-center gap-2">
                        <img className="h-[40px]" src="/logo.png" alt="logo" />
                        <span className="text-[18px] md:text-[25px] font-bold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">APEX APPS</span>
                    </Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {navLinks}
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn text-white rounded-[4px] bg-gradient-to-r from-[#632EE3] to-[#9F62F2] p-4 border-0" href="https://github.com/Injamhossan" target="_blank">
                        <i className="fa-brands fa-github text-[20px]"></i>Contribute
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;