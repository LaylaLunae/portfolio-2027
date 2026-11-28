import { NavLink } from 'react-router-dom';
import type { PageData } from '../../types/PageData';
import NavSelector from './NavSelector';

interface NavItemProps {
    page: PageData;
}

function NavItem({ page }: NavItemProps) {
    return (
        <li>
            <NavLink
                to={page.path}
                className="relative inline-block font-quattrocento text-[3.25cqw] text-white"
            >
                {({ isActive }) => (
                    <>
                        {isActive && <NavSelector />}
                        <span className="relative">{page.name}</span>
                    </>
                )}
            </NavLink>
        </li>
    );
}

export default NavItem
