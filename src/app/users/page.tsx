import Link from "next/link";

const UsersPage = () => {
    return (
        <div>
            <p>Users Page</p>
            <Link href="/users/1">GO TO User 1</Link>
            <Link href="/users/2">GO TO User 2</Link>
        </div>
    );
};

export default UsersPage;