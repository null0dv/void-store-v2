import { ArrowUpRight, Menu, Search } from "lucide-react";
import Link from "next/link";

const links = [
  ["ALL OBJECTS", "/products"],
  ["NULLCRAFT", "/products?series=nullcraft"],
  ["PRE-LOVED", "/products?series=preloved"],
  ["MINERALS", "/products?series=minerals"],
];

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#content">
        跳至主要內容
      </a>
      <div className="announcement">
        獨立創作・古著選物・天然礦石 <span>CURATED BY _NULL</span>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" aria-label="VOID.STORE 首頁" className="wordmark">
            VOID<span>.STORE</span>
          </Link>
          <nav className="desktop-nav" aria-label="主要導覽">
            {links.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Link
              className="icon-button"
              href="/products#search"
              aria-label="搜尋商品"
            >
              <Search size={18} />
            </Link>
            <a
              className="contact-link"
              href="https://line.me/R/ti/p/@null.void"
              target="_blank"
              rel="noopener noreferrer"
            >
              CONTACT <ArrowUpRight size={14} />
            </a>
            <details className="mobile-menu">
              <summary className="icon-button" aria-label="開啟導覽選單">
                <Menu size={21} />
              </summary>
              <nav aria-label="手機導覽">
                {links.map(([label, href]) => (
                  <Link key={href} href={href}>
                    {label}
                    <ArrowUpRight size={15} />
                  </Link>
                ))}
              </nav>
            </details>
          </div>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Link href="/" className="wordmark">
            VOID<span>.STORE</span>
          </Link>
          <p>
            Objects with a past.
            <br />
            Objects for what's next.
          </p>
        </div>
        <div>
          <p className="eyebrow">EXPLORE</p>
          <Link href="/products">所有物件</Link>
          <Link href="/products?series=nullcraft">NULLCRAFT</Link>
          <Link href="/products?series=minerals">天然礦石</Link>
        </div>
        <div>
          <p className="eyebrow">GET IN TOUCH</p>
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
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} VOID.STORE</span>
        <span>HANDMADE / PRE-LOVED / MINERALS</span>
        <Link href="/admin">管理登入 ↗</Link>
      </div>
    </footer>
  );
}
