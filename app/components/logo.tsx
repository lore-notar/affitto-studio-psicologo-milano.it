import LogoIcon from "./logo-icon";

export default function Logo({
    variant = "dark",
}: {
    variant?: "dark" | "light";
}) {
    return (
        <div
            className={`flex items-center gap-3 ${variant === "dark" ? "text-sage" : "text-cream"}`}
        >
            <LogoIcon className="h-14 w-auto shrink-0" />
            <div className="flex flex-col gap-1">
                <span className="font-serif text-2xl leading-none">
                    Corso Lodi
                </span>
                <span className="text-[11px] font-bold tracking-wide">
                    STUDI PER PSICOLOGI
                </span>
            </div>
        </div>
    );
}
