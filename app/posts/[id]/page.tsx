import { getDetailPost } from "@/app/lib/api";

interface PageProps {
  params: {
    id: number;
  };
}

export default async function Page({ params }: PageProps) {
  const resolvedParams = await params;
  const { id } = resolvedParams;
  const post = await getDetailPost(id);
  console.log(post);

  return (
    <div className="post-detail">
      <h1>{post.title}</h1>
      <div className="content">{post.body}</div>
    </div>
  );
}
