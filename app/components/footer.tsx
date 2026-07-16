import Link from "next/link";
import Logo from "./logo";

export default function Footer() {
    return (
        <footer className="bg-sage text-cream">
            <div className="mx-auto flex max-w-360 flex-col gap-10 px-6 py-12 sm:px-10">
                <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                    <Logo variant="light" />
                    <div className="flex gap-6 text-sm">
                        <Link href="/privacy-policy" className="hover:underline">
                            Privacy Policy
                        </Link>
                        <span aria-hidden="true">|</span>
                        <Link href="/cookie-policy" className="hover:underline">
                            Cookie Policy
                        </Link>
                    </div>
                </div>
                <div className="border-t border-cream/20 pt-6 text-sm">
                    © {new Date().getFullYear()} Corso Lodi – Studi per
                    psicologi. Tutti i diritti riservati.
                </div>
            </div>
        </footer>
    );
}
