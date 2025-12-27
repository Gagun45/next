import {FC} from "react";
import {INavLink} from "@/models/INavLink";
import Link from "next/link";

type Props = { link: INavLink };
export const NavLink:FC<Props> = ({link:{href,label}}) => {
    return (
        <li className={'flex'}>
            <Link className={'border p-2'} href={href}>{label}</Link>
        </li>
    );
};