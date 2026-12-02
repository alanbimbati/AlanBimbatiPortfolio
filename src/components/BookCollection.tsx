"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { books, shelves, type Book, type Shelf } from "@/data/books";
import { cn } from "@/lib/utils";

const Cover = ({ book, shelf, index }: { book: Book; shelf: Shelf; index: number }) => (
    <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.04 }}
        className="group flex flex-col"
    >
        <div
            className="relative aspect-[2/3] overflow-hidden rounded-r-md rounded-l-sm shadow-[6px_8px_20px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:-translate-y-2 group-hover:-rotate-1"
            style={{ background: `linear-gradient(155deg, ${shelf.from}, ${shelf.to})` }}
        >
            {/* Spine crease and page edge, so a gradient reads as a physical book. */}
            {book.cover && (
                <Image
                    src={book.cover}
                    alt={`Copertina di ${book.title}`}
                    fill
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 45vw"
                    className="object-cover"
                />
            )}
            <div className="absolute inset-y-0 left-0 z-10 w-3 bg-gradient-to-r from-black/50 via-white/10 to-transparent" />
            <div className="absolute inset-y-1 right-0 z-10 w-[3px] bg-white/20" />
            {!book.cover && <div className="flex h-full flex-col justify-between p-4 pl-6">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/60">
                    {book.series ?? shelf.name}
                </span>
                <h3
                    lang="it"
                    className={cn(
                        "hyphens-auto break-words font-serif font-bold leading-tight text-white drop-shadow",
                        book.title.length > 24 ? "text-base sm:text-lg" : "text-lg sm:text-xl"
                    )}
                >
                    {book.title}
                </h3>
                <span className="text-xs font-medium text-white/80">{book.author}</span>
            </div>}
        </div>
        <div className="mt-3 space-y-0.5">
            <p className="text-sm font-semibold leading-snug text-white">{book.title}</p>
            <p className="text-xs text-gray-400">
                {book.author}
                {book.year && <span className="text-gray-600"> · {book.year}</span>}
            </p>
        </div>
    </motion.article>
);

export const BookCollection = () => (
    <div className="space-y-16">
        {shelves.map((shelf) => {
            const shelfBooks = books.filter((b) => b.shelf === shelf.id);
            return (
                <section key={shelf.id} id={shelf.id}>
                    <header className="mb-6 flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                        <div>
                            <h2 className="text-2xl font-bold tracking-tight text-white">{shelf.name}</h2>
                            <p className="text-sm text-gray-500">{shelf.tagline}</p>
                        </div>
                        <span className="font-mono text-xs text-gray-500">
                            {shelfBooks.length} {shelfBooks.length === 1 ? "libro" : "libri"}
                        </span>
                    </header>
                    <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                        {shelfBooks.map((book, i) => (
                            <Cover key={book.title} book={book} shelf={shelf} index={i} />
                        ))}
                    </div>
                    {/* The wooden ledge the books stand on. */}
                    <div className="mt-6 h-2 rounded-sm bg-gradient-to-b from-white/10 to-transparent" />
                </section>
            );
        })}
    </div>
);
