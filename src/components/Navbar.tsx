import { NavLink } from 'react-router-dom';
import type { PageData } from '../types/PageData';
import type { ReactElement } from 'react';
import { getAllPages } from '../configs/PageData';
import logo from '../assets/images/logo-blanc.svg';
import css from './navbar.module.css';

function Navbar() {
    function formateNavbar(page: PageData): ReactElement {
        return (
            <li>
                <NavLink
                    to={page.path}
                    className={({ isActive }) =>
                        isActive ? `${css.navbarLinksA} ${css.active}` : css.navbarLinksA
                    }
                >
                    {page.name}
                </NavLink>
            </li>
        );
    }

    const pages: PageData[] = getAllPages();

    return (
        <nav className={css.navbar}>
            <div className={css.navbarLogoContainer}>
                <img className={css.navbarLogo} src={logo} alt="logo" />
            </div>
            <div>
                <ul className={css.navbarLinks}>
                    {pages
                        .filter(page => page.navbar == true)
                        .map(page => formateNavbar(page))}
                </ul>
            </div>
        </nav>
    )
}

export default Navbar