import Link from "next/link";

const PostsPage = () => {
  return (
      <div>
          <p>Posts Page</p>
          <Link href="/posts/1">GO TO Post 1</Link>
          <Link href="/posts/2">GO TO Post 2</Link>
      </div>
  );
};

export default PostsPage;