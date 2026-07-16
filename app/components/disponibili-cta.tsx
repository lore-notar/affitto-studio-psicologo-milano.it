import Image from "next/image";
import Link from "next/link";
import LogoIcon from "./logo-icon";

export default function DisponibiliCta() {
    return (
        <section
            id="contatti"
            className="mx-auto max-w-360 px-6 py-16 sm:px-10"
        >
            <div className="flex flex-col items-start gap-10 rounded-3xl border border-stone/10 bg-white p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex gap-5">
                    <LogoIcon className="hidden h-16 w-auto shrink-0 text-sage sm:block" />
                    <div className="flex flex-col gap-3">
                        <h2 className="font-serif text-2xl text-forest sm:text-3xl">
                            Disponibili da settembre
                        </h2>
                        <p className="max-w-xl text-base leading-relaxed text-stone">
                            Stiamo organizzando le giornate di utilizzo dello
                            studio inseme ai colleghi. Cottattaci per
                            ricevere informazioni o fissare una visita
                        </p>
                    </div>
                </div>
                <div className="flex shrink-0 flex-col items-start gap-4">
                    <Link
                        href="https://wa.me/390000000000"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-[10px] border border-sage px-7 py-3.5 font-semibold text-sage transition-colors hover:bg-sage/10"
                    >
                        <Image
                            src="/icons/whatsapp.svg"
                            alt=""
                            width={20}
                            height={20}
                            aria-hidden="true"
                        />
                        WhatsApp
                    </Link>
                    <Link
                        href="mailto:studicorsolodi@gmail.com"
                        className="flex items-center gap-2 text-sage"
                    >
                        <Image
                            src="/icons/email.svg"
                            alt=""
                            width={20}
                            height={15}
                            aria-hidden="true"
                        />
                        studicorsolodi@gmail.com
                    </Link>
                </div>
            </div>
        </section>
    );
}
