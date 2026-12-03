import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

type Work = { title: string; tag: string; desc: string; href: string; image?: string };

const toTheMooon: Work = {
    title: "To The Mooon",
    tag: "Libro + gioco da tavolo",
    desc: "Impara Bitcoin giocando: un libro e un gioco da tavolo, accessibili e coinvolgenti per tutti.",
    href: "https://tothemooon.it",
    image: "/images/tothemooon.png",
};

const small: Work[] = [
    {
        title: "Ortix",
        tag: "Wiki personale",
        desc: "Il mio orto digitale: tutto quello che imparo su sovranità digitale e Bitcoin, gratis.",
        href: "https://ortix.vercel.app/",
        image: "/images/Ortix.png",
    },
    {
        title: "YouTube",
        tag: "Video",
        desc: "Bitcoin e tecnologia per la tua libertà, spiegati in modo chiaro.",
        href: "https://www.youtube.com/@alanbimbati",
    },
    {
        title: "Blog Telegram",
        tag: "Diario pubblico",
        desc: "Riflessioni personali, sviluppo e decentralizzazione.",
        href: "https://t.me/s/AlanBimbatiBlog",
        image: "/images/AlanBimbatiBlog.png",
    },
];

const Arrow = ({ dark = false }: { dark?: boolean }) => (
    <span
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl font-bold transition-transform group-hover:-rotate-45 ${dark ? "bg-ink text-btc" : "bg-btc text-ink"}`}
    >
        →
    </span>
);

const Tag = ({ children }: { children: string }) => (
    <span className="rounded-full border border-line bg-ink px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-paper">
        {children}
    </span>
);

const Card = ({ work, big = false }: { work: Work; big?: boolean }) => (
    <a
        href={work.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-line bg-ink-2 p-6 md:p-7 ${big ? "min-h-[440px] md:min-h-[520px]" : "min-h-[380px] md:min-h-[400px]"}`}
    >
        {work.image ? (
            <>
                <Image
                    src={work.image}
                    alt=""
                    fill
                    sizes={big ? "(min-width: 768px) 780px, 100vw" : "(min-width: 768px) 400px, 100vw"}
                    className="object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
            </>
        ) : (
            <div className="absolute inset-x-7 top-24 flex h-40 items-center justify-center rounded-2xl bg-ink-3">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-btc transition-transform group-hover:scale-110">
                    <span className="ml-1 h-0 w-0 border-y-[12px] border-l-[20px] border-y-transparent border-l-ink" />
                </span>
            </div>
        )}
        <div className="relative flex items-start justify-between">
            <Tag>{work.tag}</Tag>
            <Arrow />
        </div>
        <div className="relative">
            <h3 className={`font-display font-black tracking-[-0.03em] text-paper ${big ? "text-4xl md:text-[52px]" : "text-3xl md:text-[34px]"}`}>
                {work.title}
            </h3>
            <p className={`mt-3 max-w-lg leading-relaxed text-muted ${big ? "text-lg" : "text-base"}`}>{work.desc}</p>
        </div>
    </a>
);

export const WorkSection = () => (
    <section id="lavori" className="mx-auto max-w-[1240px] scroll-mt-24 px-5 py-24 md:px-0 md:py-32">
        <SectionHeader num="01" label="Cosa costruisco" title="Lavori in corso" lead="Libri, giochi, mercati e strumenti. Tutto open, tutto in satoshi." />
        <div className="grid gap-5 md:grid-cols-[780px_1fr]">
            <Reveal><Card work={toTheMooon} big /></Reveal>
            <Reveal delay={0.1}>
                <a
                    href="https://barattolo.store/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex h-full min-h-[440px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-btc-light via-btc to-btc-ember p-6 text-ink md:min-h-[520px] md:p-7"
                >
                    <div className="flex items-start justify-between">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em]">Mercatino su Nostr</span>
                        <Arrow dark />
                    </div>
                    <p className="font-display text-[120px] font-black leading-[0.85] tracking-[-0.06em] transition-transform duration-500 group-hover:-translate-y-1">
                        21<br />sats
                    </p>
                    <div>
                        <h3 className="font-display text-3xl font-black tracking-[-0.03em] md:text-[34px]">Barattolo</h3>
                        <p className="mt-3 font-medium leading-relaxed">Compra e vendi in satoshi, senza intermediari né censura.</p>
                    </div>
                </a>
            </Reveal>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
            {small.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.08}><Card work={w} /></Reveal>
            ))}
        </div>
    </section>
);
