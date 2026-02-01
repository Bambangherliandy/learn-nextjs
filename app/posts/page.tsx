import Image from "next/image";
import Link from "next/link";
import { getAllPost } from "../lib/api";
import PostList from "../components/PostList";

export default async function Page() {
  const posts = await getAllPost();
  return (
    <>
      <div className="main-heading">
        <h2>Daftar tulisan</h2>
        <p className="subtitle">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi suscipit
          excepturi ratione voluptatum, temporibus officia dolorem doloremque
          totam illo sed fugiat quis eligendi odio molestias aut consequatur rem
          delectus et.
        </p>
      </div>
      <PostList posts={posts} />
    </>
  );
}
