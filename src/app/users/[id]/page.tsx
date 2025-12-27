import type { Metadata } from 'next';
export const generateMetadata = async ({params}:Props):Promise<Metadata> => {
    const {id} = await params
    return {
        title: `User ${id}`,
        description: `User ${id} description`,
    }
}

type Props = {
    params: Promise<{
        id: string;
    }>
}

const UserPage = async ({params}:Props) => {
    const {id} = await params;
    return (
        <div>
            User {id}
        </div>
    );
};

export default UserPage;