import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { books } from "@/data/books";

const featured = ["bitcoin-standard", "fiat-standard", "individuo-sovrano", "mastering-bitcoin", "mastering-lightning", "1984", "mondo-nuovo"];

export const LibrarySection = () => {
    const picks = featured
        .map((slug) => books.find((b) => b.cover === `/images/books/${slug}.jpg`))
        .filter((b): b is NonNullable<typeof b> => Boolean(b));
    return (
        <section className="mx-auto max-w-[1240px] px-5 pb-24 md:px-0 md:pb-32">
            <SectionHeader
                num="04"
                label="Libreria"
                title="Cosa mi ha formato"
                aside={
                    <Link href="/libri" className="w-fit rounded-full border border-line px-6 py-3 font-semibold text-paper transition-colors hover:border-btc hover:text-btc">
                        Tutti i {books.length} libri →
                    </Link>
                }
            />
            <div className="-mx-5 flex gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-7 md:overflow-visible md:px-0">
                {picks.map((b, i) => (
                    <Reveal key={b.title} delay={i * 0.05} className="w-36 shrink-0 md:w-auto">
                        <Link href="/libri" className="group block">
                            <div className="relative aspect-[2/3] overflow-hidden rounded-md shadow-[6px_10px_24px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:-translate-y-2 group-hover:-rotate-1">
                                <Image src={b.cover!} alt={`${b.title}, ${b.author}`} fill sizes="170px" className="object-cover" />
                            </div>
                            <div className="mt-4 h-1 rounded bg-line" />
                        </Link>
                    </Reveal>
                ))}
            </div>
        </section>
    );
};
