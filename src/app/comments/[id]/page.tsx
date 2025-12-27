import {Metadata} from "next";

type Props = {
    params: Promise<{id: string}>
}

export const generateMetadata = async ({ params }:Props):Promise<Metadata> => {
    const { id} = await params
    return {
        title: `Comment ${id}`,
        description: `Comment ${id} description`,
    }
}

const CommentPage = async({params}:Props) => {
    const { id} = await params
  return (
    <div>
      Comment {id}
    </div>
  );
};

export default CommentPage;