import { Reveal } from "@/components/Reveal";
import { Dot } from "@/components/SectionHeader";

const links = [
    { label: "Nostr", value: "alan@alanbimbati.dev", href: "https://njump.me/alan@alanbimbati.dev" },
    { label: "Telegram", value: "@AlanBimbati", href: "https://t.me/AlanBimbati" },
    { label: "Email", value: "alan.bimbati@protonmail.com", href: "mailto:alan.bimbati@protonmail.com" },
    { label: "GitHub", value: "alanbimbati", href: "https://github.com/alanbimbati" },
    { label: "YouTube", value: "@alanbimbati", href: "https://www.youtube.com/@alanbimbati" },
    { label: "LinkedIn", value: "alanbimbati", href: "https://www.linkedin.com/in/alanbimbati/" },
];

export const ContactSection = () => (
    <section id="contatti" className="relative scroll-mt-16 overflow-hidden border-t border-line bg-ink-2">
        <div
            aria-hidden
            className="pointer-events-none absolute -left-72 top-0 h-[800px] w-[1200px] rounded-full"
            style={{ background: "radial-gradient(ellipse, rgba(247,147,26,0.22) 0%, transparent 65%)" }}
        />
        <div className="relative mx-auto max-w-[1240px] px-5 py-24 md:px-0 md:py-32">
            <Reveal>
                <p className="font-mono text-[13px] uppercase tracking-[0.2em] text-btc">06 <span className="mx-3">/</span> Contatti</p>
                <h2 className="mt-6 font-display text-[clamp(3.6rem,15vw,13rem)] font-black leading-[0.9] tracking-[-0.05em] text-paper">
                    Parliamo<Dot />
                </h2>
            </Reveal>
            <div className="mt-16 grid gap-x-5 md:grid-cols-3">
                {links.map((l, i) => (
                    <Reveal key={l.label} delay={i * 0.05}>
                        <a
                            href={l.href}
                            target={l.href.startsWith("http") ? "_blank" : undefined}
                            rel="noopener noreferrer"
                            className="group block border-t border-line py-5"
                        >
                            <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-dim">{l.label}</span>
                            <span className="mt-2 flex items-center gap-2 break-all text-xl font-medium text-paper transition-colors group-hover:text-btc">
                                {l.value} <span className="transition-transform group-hover:translate-x-1">→</span>
                            </span>
                        </a>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);
