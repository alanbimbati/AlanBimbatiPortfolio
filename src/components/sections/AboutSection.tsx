import { Reveal } from "@/components/Reveal";
import { Dot } from "@/components/SectionHeader";
import { books } from "@/data/books";
import { apps } from "@/components/sections/AppsSection";
import { communities } from "@/components/sections/CommunitySection";

export const AboutSection = () => {
    const stats = [
        { n: "5+", label: "anni senza Meta" },
        { n: String(books.length), label: "libri che mi hanno formato" },
        { n: String(apps.length), label: "app pubblicate" },
        { n: String(communities.length), label: "community" },
    ];
    return (
        <section id="chi-sono" className="mx-auto max-w-[1240px] scroll-mt-24 px-5 pb-24 md:px-0 md:pb-32">
            <Reveal>
                <p className="border-b border-line pb-4 font-mono text-[13px] uppercase tracking-[0.2em] text-btc">
                    03 <span className="mx-3">/</span> Chi sono
                </p>
            </Reveal>
            <div className="mt-10 grid gap-12 md:grid-cols-[600px_1fr] md:gap-16">
                <Reveal>
                    <h2 className="font-display text-[44px] font-black leading-[1.02] sm:text-5xl tracking-[-0.04em] text-paper md:text-[80px]">
                        La mia mente è <span className="whitespace-nowrap"><span className="relative inline-block">open source<span className="absolute -bottom-2 left-0 h-2.5 w-full bg-btc" /></span><Dot /></span>
                    </h2>
                </Reveal>
                <Reveal delay={0.1}>
                    <p className="text-xl font-light leading-[1.6] text-paper">
                        Sono uscito da WhatsApp, Facebook e Instagram più di cinque anni fa, per dedicarmi con più lucidità
                        a ciò che conta davvero. Costruisco sistemi orientati a <span className="text-btc">privacy</span>,
                        efficienza e decentralizzazione, e condivido gratis tutto quello che imparo: la conoscenza
                        condivisa vale più di quella custodita.
                    </p>
                    <div className="mt-10 rounded-3xl border border-line bg-ink-2 p-7">
                        <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-btc">
                            Buddismo di Nichiren · Soka Gakkai dal 2017
                        </p>
                        <p className="mt-4 text-lg italic leading-relaxed text-paper">
                            La pratica mi ha mostrato la mia strada: aiutare l&apos;umanità attraverso la tecnologia. Oggi
                            il mio focus è Bitcoin, lo strumento che restituisce sovranità e libertà, una persona alla volta.
                        </p>
                    </div>
                </Reveal>
            </div>
            <div className="mt-20 grid grid-cols-2 gap-y-10 md:grid-cols-4">
                {stats.map((s, i) => (
                    <Reveal key={s.label} delay={i * 0.06} className="border-l border-line pl-6">
                        <p className={`font-display text-6xl font-black tracking-[-0.04em] ${i === 0 ? "text-btc" : "text-paper"}`}>{s.n}</p>
                        <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">{s.label}</p>
                    </Reveal>
                ))}
            </div>
        </section>
    );
};
