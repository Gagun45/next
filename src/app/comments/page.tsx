import Link from "next/link";

const CommentsPage = () => {
  return (
      <div>
          <p>Comments Page</p>
          <Link href="/comments/1">GO TO Comment 1</Link>
          <Link href="/comments/2">GO TO Comment 2</Link>
      </div>
  );
};

export default CommentsPage;