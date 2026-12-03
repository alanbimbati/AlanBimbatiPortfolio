import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { books } from "@/data/books";

const Cover = ({ book }: { book: (typeof books)[number] }) => (
    <Link href="/libri" className="group block w-36 shrink-0 md:w-44" title={`${book.title}, ${book.author}`}>
        <div className="relative aspect-[2/3] overflow-hidden rounded-md shadow-[6px_10px_24px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:-translate-y-2 group-hover:-rotate-1">
            <Image src={book.cover!} alt={`${book.title}, ${book.author}`} fill sizes="176px" className="object-cover" />
        </div>
    </Link>
);

export const LibrarySection = () => {
    const covers = books.filter((b) => b.cover);
    return (
        <section className="pb-24 md:pb-32">
            <div className="mx-auto max-w-[1240px] px-5 md:px-0">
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
            </div>
            {/* The list is rendered twice so the marquee can loop; with reduced motion it becomes a plain scroller. */}
            <div className="group/shelf overflow-hidden pb-6 pt-3 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto">
                <div className="flex w-max animate-marquee-slow group-hover/shelf:[animation-play-state:paused]">
                    {[0, 1].map((copy) => (
                        <div key={copy} className="flex shrink-0 gap-5 pr-5" aria-hidden={copy === 1}>
                            {covers.map((b) => <Cover key={b.title} book={b} />)}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
