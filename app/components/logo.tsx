import LogoIcon from "./logo-icon";

export default function Logo({
    variant = "dark",
}: {
    variant?: "dark" | "light";
}) {
    return (
        <div
            className={`flex items-center gap-2 sm:gap-3 ${variant === "dark" ? "text-sage" : "text-cream"}`}
        >
            <LogoIcon className="h-10 sm:h-14 w-auto shrink-0" />
            <div className="flex flex-col gap-0.5 sm:gap-1">
                <span className="font-serif text-lg sm:text-2xl leading-none">
                    Corso Lodi
                </span>
                <span className="text-[9px] sm:text-[11px] font-bold tracking-wide">
                    STUDI PER PSICOLOGI
                </span>
            </div>
        </div>
    );
}
