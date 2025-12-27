import type { Metadata } from 'next';
type Props = {
    params: Promise<
        {id: string}
    >
}

export const generateMetadata = async ({params}: Props):Promise<Metadata> => {
    const {id} = await params
    return {
        title: `Post ${id}`,
        description: `Post ${id} description`,
    }
}

const PostPage = async ({params}: Props) => {
    const {id} = await params
  return (
    <div>
      Post {id}
    </div>
  );
};

export default PostPage;