import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

export const apps = [
    {
        name: "Bilancio",
        desc: "Il tuo patrimonio in euro e bitcoin come una piramide dei fondi. File CSV tuoi, niente cloud.",
        icon: "/images/apps/bilancio.webp",
        href: "https://zapstore.dev/apps/casa.bilancio.app",
    },
    {
        name: "Cronache del d20",
        desc: "GDR tattico a turni in 3D: venti piani, 40 classi e cooperativa in rete locale.",
        icon: "/images/apps/cronache-d20.png",
        href: "https://zapstore.dev/apps/com.craftanything.cronached20",
    },
    {
        name: "Vita Sim",
        desc: "Simulatore di vita anime in 3D: famiglia, casa, carriere e combattimenti a turni.",
        icon: "/images/apps/vita-sim.png",
        href: "https://zapstore.dev/apps/com.craftanything.vitasim",
    },
];

export const AppsSection = () => (
    <section id="app" className="mx-auto max-w-[1240px] scroll-mt-24 px-5 pb-24 md:px-0 md:pb-32">
        <SectionHeader num="02" label="App che puoi installare" title="Sul tuo telefono, oggi" lead="Pubblicate su Zapstore: niente Play Store, niente account, niente pubblicità." />
        <div className="grid gap-5 md:grid-cols-3">
            {apps.map((app, i) => (
                <Reveal key={app.name} delay={i * 0.08}>
                    <a
                        href={app.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex h-full flex-col rounded-3xl border border-line bg-ink-2 p-7 transition-colors hover:border-btc/60"
                    >
                        <Image src={app.icon} alt="" width={88} height={88} className="rounded-[22px] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105" />
                        <h3 className="mt-7 font-display text-[26px] font-extrabold tracking-[-0.02em] text-paper">{app.name}</h3>
                        <p className="mt-3 flex-1 leading-relaxed text-muted">{app.desc}</p>
                        <span className="mt-7 w-fit rounded-full border border-line px-5 py-2 text-sm font-semibold text-paper transition-colors group-hover:border-btc group-hover:bg-btc group-hover:text-ink">
                            Scarica da Zapstore ↓
                        </span>
                    </a>
                </Reveal>
            ))}
        </div>
    </section>
);
