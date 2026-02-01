import Image from "next/image";
import Link from "next/link";
import { getLastPost } from "./lib/api";
import PostList from "./components/PostList";

export default async function Home() {
  const posts = await getLastPost();
  return (
    <>
      <div className="main-heading">
        <h1>Selamat datang di NextJs News</h1>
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
