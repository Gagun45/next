import {FC} from "react";
import {INavLink} from "@/models/INavLink";
import Link from "next/link";

type Props = { link: INavLink };
export const NavLink:FC<Props> = ({link:{href,label}}) => {
    return (
        <li className={'border p-2'}>
            <Link href={href}>{label}</Link>
        </li>
    );
};