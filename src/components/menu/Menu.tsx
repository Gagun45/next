import {NAV_LINKS} from "@/constants/navLinks";
import {NavLink} from "@/components/menu/nav-link/NavLink";

export const Menu = () => {
    return (
        <nav className={'bg-slate-800 p-2'}>
            <ul className={'flex gap-4'}>
                {NAV_LINKS.map(link => (<NavLink key={link.label} link={link}/>))}
            </ul>
        </nav>
    );
};