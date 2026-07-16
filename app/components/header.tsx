import Link from "next/link";
import Logo from "./logo";

const NAV_LINKS = [
    { href: "#gli-spazi", label: "Gli spazi" },
    { href: "#posizione", label: "Posizione" },
    { href: "#caratteristiche", label: "Caratteristiche" },
];

export default function Header() {
    return (
        <header className="sticky top-0 z-50 border-b border-stone/10 bg-cream/95 backdrop-blur">
            <div className="mx-auto flex max-w-360 items-center justify-between gap-6 px-6 py-4 sm:px-10">
                <Link href="#top" aria-label="Corso Lodi - Studi per psicologi">
                    <Logo />
                </Link>
                <nav className="hidden items-center gap-10 text-[17px] text-stone md:flex">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="transition-colors hover:text-sage"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
                <Link
                    href="/contatti"
                    className="flex shrink-0 items-center gap-1.5 sm:gap-2 rounded-[10px] bg-sage px-4 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-bold tracking-wide text-white transition-colors hover:bg-forest"
                >
                    <span className="hidden sm:inline">CONTATTACI</span>
                    <span className="inline sm:hidden">CONTATTI</span>
                    <span aria-hidden="true">→</span>
                </Link>
            </div>
        </header>
    );
}
