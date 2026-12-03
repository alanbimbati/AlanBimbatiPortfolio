import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

export const communities = [
    {
        name: "Barattolo",
        desc: "Il canale del mercatino in sats: novità, annunci e affari.",
        href: "https://t.me/barattolostore",
        image: "/images/barattolo-icon.png",
    },
    {
        name: "aROMa",
        desc: "Videogiochi e un bot che tiene viva la chat.",
        href: "https://t.me/aROMaDiVideogiochi",
        image: "/images/aromadivideogiochi.png",
    },
    {
        name: "FunzioGram",
        desc: "Come si costruisce un canale Telegram che cresce.",
        href: "https://t.me/s/FunzioGram/",
        image: "/images/funziogram.png",
    },
    {
        name: "San Suno Festival",
        desc: "Il festival annuale della musica fatta con l'AI.",
        href: "https://t.me/SanSunoAIMusicFestival",
        image: "/images/sansuno.png",
    },
];

export const CommunitySection = () => (
    <section id="community" className="mx-auto max-w-[1240px] scroll-mt-24 px-5 pb-24 md:px-0 md:pb-32">
        <SectionHeader num="05" label="Community" title="Spazi che animo" />
        <div className="grid gap-5 md:grid-cols-2">
            {communities.map((c, i) => (
                <Reveal key={c.name} delay={i * 0.08}>
                    <a
                        href={c.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-5 rounded-3xl border border-line bg-ink-2 p-6 transition-colors hover:border-btc/60"
                    >
                        <Image src={c.image} alt="" width={92} height={92} className="shrink-0 rounded-[18px]" />
                        <div>
                            <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-paper group-hover:text-btc">{c.name}</h3>
                            <p className="mt-1.5 text-[15px] leading-snug text-muted">{c.desc}</p>
                        </div>
                    </a>
                </Reveal>
            ))}
        </div>
    </section>
);
