import { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

export const Dot = () => <span className="text-btc">.</span>;

export const SectionHeader = ({ num, label, title, lead, aside }: {
    num: string;
    label: string;
    title: string;
    lead?: string;
    aside?: ReactNode;
}) => (
    <Reveal className="mb-12 md:mb-16">
        <p className="border-b border-line pb-4 font-mono text-[13px] uppercase tracking-[0.2em] text-btc">
            {num} <span className="mx-3">/</span> {label}
        </p>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display text-5xl font-black leading-[0.95] tracking-[-0.035em] text-paper md:text-7xl">
                {title}<Dot />
            </h2>
            {lead && <p className="max-w-sm text-lg leading-relaxed text-muted md:pb-2">{lead}</p>}
            {aside}
        </div>
    </Reveal>
);
