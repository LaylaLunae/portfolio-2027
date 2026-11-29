import { NavLink } from 'react-router-dom';
import type { PageData } from '../../types/PageData';
import NavSelector from './NavSelector';

interface NavItemProps {
    page: PageData;
    onNavigate?: () => void;
}

function NavItem({ page, onNavigate }: NavItemProps) {
    return (
        <li>
            <NavLink
                to={page.path}
                className="relative inline-block font-quattrocento text-white"
                onClick={onNavigate}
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
