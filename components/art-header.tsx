import Link from "next/link";
export function ArtHeader() {
  return (
    <header className="art-header">
      <Link className="art-brand" href="/">
        NULLCRAFT<span>INDEPENDENT OBJECT STUDIO</span>
      </Link>
      <nav aria-label="作品導覽">
        <Link href="/works">WORKS</Link>
        <Link href="/#commission">COMMISSION</Link>
        <Link href="/store">VOID STORE</Link>
        <Link href="/studio">ADMIN ↗</Link>
      </nav>
      <a
        href="https://line.me/R/ti/p/@null.void"
        target="_blank"
        rel="noopener noreferrer"
      >
        INQUIRE ↗
      </a>
    </header>
  );
}
export function ArtFooter() {
  return (
    <footer className="art-footer">
      <p>
        START A<br />
        CONVERSATION.
      </p>
      <div>
        <a
          href="https://line.me/R/ti/p/@null.void"
          target="_blank"
          rel="noopener noreferrer"
        >
          LINE @null.void ↗
        </a>
        <a
          href="https://www.instagram.com/nullcraft/"
          target="_blank"
          rel="noopener noreferrer"
        >
          INSTAGRAM @nullcraft ↗
        </a>
        <Link href="/studio">圖片與作品管理 ↗</Link>
        <small>© {new Date().getFullYear()} NULLCRAFT / VOID STORE</small>
      </div>
    </footer>
  );
}
