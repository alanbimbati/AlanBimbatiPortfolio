import Link from "next/link";

const links = [
    { href: "/#lavori", label: "Lavori" },
    { href: "/#app", label: "App" },
    { href: "/#chi-sono", label: "Chi sono" },
    { href: "/libri", label: "Libreria" },
    { href: "/#contatti", label: "Contatti" },
];

export const Navbar = () => (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ink/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-4 md:px-0">
            <Link href="/" className="font-display text-2xl font-black tracking-tight text-paper">
                A.B<span className="text-btc">_</span>
            </Link>
            <div className="hidden items-center gap-10 text-[15px] font-medium text-muted md:flex">
                {links.map((l) => (
                    <Link key={l.href} href={l.href} className="transition-colors hover:text-paper">
                        {l.label}
                    </Link>
                ))}
            </div>
            <a
                href="https://t.me/AlanBimbati"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line px-5 py-2 text-sm font-semibold text-paper transition-colors hover:border-btc hover:text-btc"
            >
                Scrivimi
            </a>
        </div>
    </nav>
);
