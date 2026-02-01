import Link from "next/link";
import Image from "next/image";
import ThemeSwitcher from "./ThemeSwitcher";

function Header() {
  return (
    <header className="header">
      <nav>
        <div className="logo">
          <div className="logo">
            <Link href="/">
              <Image
                src="https://static.vecteezy.com/system/resources/thumbnails/006/627/369/small_2x/cool-monkey-logo-design-illustrator-free-vector.jpg"
                width={30}
                height={30}
              ></Image>
            </Link>
          </div>
        </div>
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/posts">Posts</Link>
          <Link href="/about">About</Link>
        </div>
        <ThemeSwitcher />
      </nav>
    </header>
  );
}

export default Header;
