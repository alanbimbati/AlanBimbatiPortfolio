"use client";

import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { useZapstoreApps, ZAPSTORE_PROFILE } from "@/lib/zapstore";

const cardClass = "group flex h-full flex-col rounded-3xl border border-line bg-ink-2 p-7 transition-colors hover:border-btc/60";

export const AppsSection = () => {
    const { apps, failed } = useZapstoreApps();
    return (
        <section id="app" className="mx-auto max-w-[1240px] scroll-mt-24 px-5 pb-24 md:px-0 md:pb-32">
            <SectionHeader num="02" label="App che puoi installare" title="Sul tuo telefono, oggi" lead="Pubblicate su Zapstore: niente Play Store, niente account, niente pubblicità." />
            <div className="grid gap-5 md:grid-cols-3">
                {apps === null &&
                    [0, 1, 2].map((i) => (
                        <div key={i} className={`${cardClass} animate-pulse`} aria-hidden>
                            <div className="h-[88px] w-[88px] rounded-[22px] bg-line" />
                            <div className="mt-7 h-7 w-2/3 rounded bg-line" />
                            <div className="mt-4 h-16 rounded bg-line/60" />
                        </div>
                    ))}
                {apps?.map((app, i) => (
                    <Reveal key={app.id} delay={(i % 3) * 0.08}>
                        <a href={app.href} target="_blank" rel="noopener noreferrer" className={cardClass}>
                            {app.icon ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={app.icon} alt="" width={88} height={88} loading="lazy" className="h-[88px] w-[88px] rounded-[22px] object-cover transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105" />
                            ) : (
                                <div className="h-[88px] w-[88px] rounded-[22px] bg-line" />
                            )}
                            <h3 className="mt-7 font-display text-[26px] font-extrabold tracking-[-0.02em] text-paper">{app.name}</h3>
                            <p className="mt-3 flex-1 leading-relaxed text-muted">{app.desc}</p>
                            <span className="mt-7 w-fit rounded-full border border-line px-5 py-2 text-sm font-semibold text-paper transition-colors group-hover:border-btc group-hover:bg-btc group-hover:text-ink">
                                Scarica da Zapstore ↓
                            </span>
                        </a>
                    </Reveal>
                ))}
            </div>
            {(failed || apps?.length === 0) && (
                <p className="text-muted">
                    {failed ? "Zapstore non risponde in questo momento. " : ""}
                    <a href={ZAPSTORE_PROFILE} target="_blank" rel="noopener noreferrer" className="text-btc underline">
                        Vedi tutte le mie app su Zapstore
                    </a>
                </p>
            )}
            {apps && apps.length > 0 && (
                <p className="mt-8">
                    <a href={ZAPSTORE_PROFILE} target="_blank" rel="noopener noreferrer" className="font-mono text-[13px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-btc">
                        Il mio profilo su Zapstore →
                    </a>
                </p>
            )}
        </section>
    );
};

/** Number of published apps, for the stats row; "—" until loaded. */
export const AppCount = () => {
    const { apps, failed } = useZapstoreApps();
    return <>{apps === null || failed ? "—" : apps.length}</>;
};
