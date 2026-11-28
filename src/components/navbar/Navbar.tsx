import { getNavbarPages } from '../../configs/PageData';
import ribbon from '../../assets/images/navbar.svg';
import NavItem from './NavItem';

const navLayout = "@container fixed inset-x-0 top-5 z-100 mx-auto grid w-[clamp(32rem,45vw,56rem)]";
const sameCell = "col-start-1 row-start-1";

function Navbar() {
    return (
        <nav className={navLayout}>
            <img
                className={`${sameCell} block w-full drop-shadow-[0_8px_6px_rgba(0,0,0,0.35)]`}
                src={ribbon}
                alt=""
            />
            <ul className={`${sameCell} relative flex items-center justify-center gap-[6cqw]`}>
                {getNavbarPages().map((page) => (
                    <NavItem key={page.id} page={page} />
                ))}
            </ul>
        </nav>
    );
}

export default Navbar
