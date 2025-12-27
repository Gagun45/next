import Link from "next/link";

const Menu = () => {
    const LINKS = [
        {href: '/users', label: 'Users'},
        {href: '/posts', label: 'Posts'},
        {href: '/comments', label: 'Comments'},
    ]
  return (
    <ul className="flex bg-slate-500 p-2 gap-4">
        {LINKS.map(link=>(
            <Link key={link.href} href={link.href}>{link.label}</Link>
        ))}
    </ul>
  );
};

export default Menu;