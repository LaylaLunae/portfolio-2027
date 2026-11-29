import { useEffect, useState } from 'react';
import { getNavbarPages } from '../../configs/PageData';
import MenuIcon from '../../assets/images/menu-icon.svg?react';
import CloseIcon from '../../assets/images/close-icon.svg?react';
import NavItem from './NavItem';

const toggleButton = "fixed top-(--navbar-top) right-5 z-102 grid size-10 place-items-center";
const overlay = "fixed inset-0 z-100 bg-black/50 transition-opacity duration-300";
const panel = "fixed inset-y-0 right-0 z-101 w-3/4 max-w-60 bg-linear-to-b from-red from-30% to-deep-purple px-8 pt-24 transition-transform duration-300";

function NavBurger() {
    const [isOpen, setIsOpen] = useState(false);
    const close = () => setIsOpen(false);

    useEffect(() => {
        if (!isOpen) return;

        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsOpen(false);
        };
        window.addEventListener("keydown", closeOnEscape);
        return () => window.removeEventListener("keydown", closeOnEscape);
    }, [isOpen]);

    return (
        <nav className="sm:hidden">
            <button
                type="button"
                className={toggleButton}
                aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
                aria-expanded={isOpen}
                aria-controls="burger-panel"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen
                    ? <CloseIcon className="size-8 text-white" aria-hidden="true" />
                    : <MenuIcon className="size-8 text-gold" aria-hidden="true" />}
            </button>

            <div
                className={`${overlay} ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
                onClick={close}
                aria-hidden="true"
            />

            <div
                id="burger-panel"
                className={`${panel} ${isOpen ? "translate-x-0" : "translate-x-full"}`}
                inert={!isOpen}
            >
                <ul className="flex flex-col items-start gap-8 text-2xl">
                    {getNavbarPages().map((page) => (
                        <NavItem key={page.id} page={page} onNavigate={close} />
                    ))}
                </ul>
            </div>
        </nav>
    );
}

export default NavBurger
