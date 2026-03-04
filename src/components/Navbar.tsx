import { NavLink } from 'react-router-dom';
import type { PageData } from '../types/PageData';
import type { ReactElement } from 'react';
import { getAllPages } from '../configs/PageData';

function Navbar() {
    function formateNavbar(page: PageData): ReactElement {
        return (
            <li>
                <NavLink to={page.path}>
                    {page.name}
                </NavLink>
            </li>
        );
    }

    const pages: PageData[] = getAllPages();

    return (
        <nav className="navbar">
            <div>
                <ul className="navbar-links">
                    {pages
                        .filter(page => page.navbar == true)
                        .map(page => formateNavbar(page))}
                </ul>
            </div>
        </nav>
    )
}

export default Navbar