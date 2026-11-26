import { NavLink } from 'react-router-dom';
import type { PageData } from '../types/PageData';
import type { ReactElement } from 'react';
import { getNavbarPages } from '../configs/PageData';
import ribbon from '../assets/images/navbar.svg';

const navLayout = "@container fixed inset-x-0 top-5 z-100 mx-auto grid w-[clamp(32rem,45vw,56rem)]";
const sameCell = "col-start-1 row-start-1";

function formateNavbar(page: PageData): ReactElement {
    return (
        <li key={page.id}>
            <NavLink
                to={page.path}
                className="font-quattrocento text-[3.25cqw] text-white"
            >
                {page.name}
            </NavLink>
        </li>
    );
}

function Navbar() {
    return (
        <nav className={navLayout}>
            <img
                className={`${sameCell} block w-full drop-shadow-[0_8px_6px_rgba(0,0,0,0.35)]`}
                src={ribbon}
                alt=""
            />
            <ul className={`${sameCell} relative flex items-center justify-center gap-[6cqw]`}>
                {getNavbarPages().map(formateNavbar)}
            </ul>
        </nav>
    );
}

export default Navbar
