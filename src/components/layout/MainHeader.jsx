import Link from "next/link";

export default function MainHeader() {
  return (
    <>
      <header>
        <nav>
          <ul>
            <li>
              <Link href="/">Main Header</Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
