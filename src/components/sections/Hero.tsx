import Image from "next/image";
import { Dot } from "@/components/SectionHeader";

// Fetched on the server and cached, so visitors never call a third party.
async function blockHeight(): Promise<number | null> {
    // A static build would freeze the height at build time, so it is left out there.
    if (process.env.NSITE === "1") return null;
    try {
        const res = await fetch("https://mempool.space/api/blocks/tip/height", { next: { revalidate: 600 } });
        if (!res.ok) return null;
        const height = Number(await res.text());
        return Number.isFinite(height) ? height : null;
    } catch {
        return null;
    }
}

export async function Hero() {
    const height = await blockHeight();
    return (
        <section className="relative overflow-hidden pt-28 md:pt-36">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 hidden md:block"
                style={{
                    backgroundImage: "linear-gradient(to right, #1C1916 1px, transparent 1px)",
                    backgroundSize: "calc(1240px / 12) 100%",
                    backgroundPosition: "calc(50% - 620px) 0",
                }}
            />
            <div
                aria-hidden
                className="pointer-events-none absolute -right-48 -top-72 h-[1100px] w-[1100px] rounded-full"
                style={{ background: "radial-gradient(circle, rgba(247,147,26,0.34) 0%, rgba(194,65,12,0.12) 45%, transparent 70%)" }}
            />

            <div className="relative mx-auto grid max-w-[1240px] gap-14 px-5 pb-20 md:grid-cols-[1fr_424px] md:gap-8 md:px-0 md:pb-24">
                <div>
                    <p className="flex flex-wrap items-center gap-x-3 font-mono text-[12px] uppercase tracking-[0.16em] text-muted md:text-[13px]">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-green opacity-60 motion-reduce:animate-none" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyber-green" />
                        </span>
                        Disponibile
                        {height && <span>· Blocco {height.toLocaleString("it-IT")}</span>}
                    </p>

                    <h1 className="mt-8 font-display text-[clamp(4.2rem,12.5vw,11rem)] font-black leading-[0.88] tracking-[-0.045em] text-paper">
                        ALAN<br />BIMBATI<Dot />
                    </h1>

                    <p className="mt-8 max-w-xl text-2xl font-light leading-snug text-paper md:text-[30px] md:leading-[1.3]">
                        Insegno Bitcoin e costruisco strumenti per riprenderti soldi, dati e tempo.
                    </p>
                    <p className="mt-8 font-mono text-[13px] uppercase tracking-[0.22em] text-btc md:text-sm">
                        Developer <span className="mx-2">/</span> Bitcoiner <span className="mx-2">/</span> Buddista
                    </p>

                    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                        <a
                            href="#lavori"
                            className="rounded-full bg-btc px-8 py-4 text-center text-lg font-semibold text-ink transition-transform hover:-translate-y-0.5 hover:bg-btc-light"
                        >
                            Scopri i miei lavori ↓
                        </a>
                        {[
                            { href: "https://www.youtube.com/@alanbimbati", label: "Canale YouTube" },
                            { href: "https://t.me/s/AlanBimbatiBlog", label: "Telegram" },
                        ].map((cta) => (
                            <a
                                key={cta.href}
                                href={cta.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-full border border-line px-8 py-4 text-center text-lg font-semibold text-paper transition-colors hover:border-paper"
                            >
                                {cta.label}
                            </a>
                        ))}
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-[424px] md:mt-6">
                    <div className="relative rounded-[28px] border border-line bg-ink-2 p-3.5">
                        <div className="relative aspect-[396/572] overflow-hidden rounded-[20px]">
                            <Image src="/images/Alan.png" alt="Alan Bimbati" fill priority sizes="(min-width: 768px) 400px, 90vw" className="object-cover" />
                            <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/95 to-transparent" />
                            <div className="absolute bottom-6 left-6 flex items-center gap-3 rounded-full border border-line bg-ink px-5 py-2.5 text-[15px] font-medium">
                                <span className="h-2.5 w-2.5 rounded-full bg-btc" />
                                Referente Bitcoin Edu
                            </div>
                        </div>
                    </div>
                    <div className="absolute -right-3 -top-10 flex h-36 w-36 rotate-12 items-center justify-center rounded-full bg-btc text-center font-display text-lg font-extrabold leading-tight text-ink shadow-[0_10px_40px_rgba(247,147,26,0.35)] md:-right-8 md:h-40 md:w-40 md:text-xl">
                        5+ anni<br />fuori da Meta
                    </div>
                </div>
            </div>

            <Ticker />
        </section>
    );
}

const words = ["Bitcoin", "Privacy", "Open source", "Nostr", "Sovranità digitale", "Lightning"];

const Ticker = () => (
    <div className="relative overflow-hidden bg-gradient-to-r from-btc to-btc-light py-5" aria-label={words.join(", ")}>
        <div className="flex w-max animate-marquee" aria-hidden>
            {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0">
                    {[...words, ...words].map((w, i) => (
                        <span key={i} className="flex items-center whitespace-nowrap font-display text-3xl font-black uppercase tracking-tight text-ink md:text-[40px]">
                            <span className="px-6">{w}</span>•
                        </span>
                    ))}
                </div>
            ))}
        </div>
    </div>
);
