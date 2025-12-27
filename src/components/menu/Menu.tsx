import {NAV_LINKS} from "@/constants/links";
import {NavLink} from "@/components/menu/nav-link/NavLink";

export const Menu = () => {
    return (
        <nav className={'bg-stone-600'}>
            <ul className={'flex gap-2'}>
                {NAV_LINKS.map((link) => (
                    <NavLink key={link.label} link={link}/>
                ))}
            </ul>
        </nav>
    );
};