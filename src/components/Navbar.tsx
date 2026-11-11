import { NavLink } from 'react-router-dom';
import type { PageData } from '../types/PageData';
import type { ReactElement } from 'react';
import { getAllPages } from '../configs/PageData';
import logo from '../assets/images/logo-blanc.svg';

const linkBase = "flex items-center rounded-full px-4.5 py-2 font-quattrocento text-[1.2rem] text-white transition-all duration-300";
const linkActive = "bg-gold font-bold shadow-[0_2px_8px_rgba(0,0,0,0.15)]";
const linkInactive = "hover:bg-white/15";

function Navbar() {
    function formateNavbar(page: PageData): ReactElement {
        return (
            <li className="flex items-center">
                <NavLink
                    to={page.path}
                    className={({ isActive }) =>
                        `${linkBase} ${isActive ? linkActive : linkInactive}`
                    }
                >
                    {page.name}
                </NavLink>
            </li>
        );
    }

    const pages: PageData[] = getAllPages();

    return (
        <nav className="fixed top-5 left-1/2 z-100 flex w-fit -translate-x-1/2 items-center justify-center gap-6 rounded-full bg-red px-4 py-2 shadow-[0_8px_9px_-2px_rgba(0,0,0,0.25)]">
            <div className="flex items-center">
                <img className="block h-10 w-auto" src={logo} alt="logo" />
            </div>
            <div>
                <ul className="flex items-center gap-1.5">
                    {pages
                        .filter(page => page.navbar == true)
                        .map(page => formateNavbar(page))}
                </ul>
            </div>
        </nav>
    )
}

export default Navbar
