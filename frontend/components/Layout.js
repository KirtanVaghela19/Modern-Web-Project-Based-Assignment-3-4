import Link from "next/link";
import { useRouter } from "next/router";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/papers", label: "Papers" },
  { href: "/projects", label: "Projects" },
  { href: "/researchers", label: "Researchers" },
  { href: "/submit", label: "Submit Paper" }
];

export default function Layout({ title, eyebrow, children }) {
  const router = useRouter();

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brandLockup">
          <div className="brandKicker">Academic Collaboration Platform</div>
          <div className="brand">ResearchHub</div>
          <p className="brandText">
            Track emerging work, monitor active projects, and submit new research for review.
          </p>
        </div>

        <nav className="nav">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={router.pathname === item.href ? "navLink navLinkActive" : "navLink"}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="main">
        <header className="hero">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
        </header>
        {children}
      </main>
    </div>
  );
}
