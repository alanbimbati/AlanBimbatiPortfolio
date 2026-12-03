export type Shelf = {
    id: string;
    name: string;
    tagline: string;
    // Two cover colours for the generated gradient covers of this shelf.
    from: string;
    to: string;
};

export type Book = {
    title: string;
    original?: string;
    author: string;
    year?: number;
    shelf: Shelf["id"];
    cover?: string;
    series?: string;
};

export const shelves: Shelf[] = [
    { id: "fantasy", name: "Fantasy", tagline: "Robot, universi paralleli e daimon", from: "#3b1d6e", to: "#0f3b5c" },
    { id: "bitcoin", name: "Bitcoin", tagline: "Moneta sana, dal protocollo al villaggio", from: "#F7931A", to: "#7a3d00" },
    { id: "privacy", name: "Privacy", tagline: "Crittografia, sorveglianza e sovranità", from: "#00a32a", to: "#06281a" },
    { id: "austriaca", name: "Economia austriaca", tagline: "La moneta senza monopolio", from: "#8c6a2f", to: "#2b1f0c" },
    { id: "politica", name: "Politica", tagline: "Distopie che sembrano cronaca", from: "#8b1e1e", to: "#1f0a0a" },
    { id: "psichedelici", name: "Psichedelici", tagline: "Molecole e piante che aprono la mente", from: "#b0247a", to: "#2a1a6e" },
    { id: "salute", name: "Salute", tagline: "Corpo, malattia e guarigione", from: "#2f7d6d", to: "#0c2a24" },
];

export const books: Book[] = [
    { title: "Io, robot", cover: "/images/books/io-robot.jpg", original: "I, Robot", author: "Isaac Asimov", year: 1950, shelf: "fantasy", series: "Ciclo dei robot" },
    { title: "Il secondo libro dei robot", cover: "/images/books/secondo-libro-robot.jpg", original: "The Rest of the Robots", author: "Isaac Asimov", year: 1964, shelf: "fantasy", series: "Ciclo dei robot" },
    { title: "Abissi d'acciaio", cover: "/images/books/abissi-acciaio.jpg", original: "The Caves of Steel", author: "Isaac Asimov", year: 1954, shelf: "fantasy", series: "Ciclo dei robot" },
    { title: "Il sole nudo", cover: "/images/books/sole-nudo.jpg", original: "The Naked Sun", author: "Isaac Asimov", year: 1957, shelf: "fantasy", series: "Ciclo dei robot" },
    { title: "I robot dell'alba", cover: "/images/books/robot-alba.jpg", original: "The Robots of Dawn", author: "Isaac Asimov", year: 1983, shelf: "fantasy", series: "Ciclo dei robot" },
    { title: "I robot e l'impero", cover: "/images/books/robot-impero.jpg", original: "Robots and Empire", author: "Isaac Asimov", year: 1985, shelf: "fantasy", series: "Ciclo dei robot" },
    { title: "La bussola d'oro", cover: "/images/books/bussola-oro.jpg", original: "Northern Lights", author: "Philip Pullman", year: 1995, shelf: "fantasy", series: "Queste oscure materie" },
    { title: "La lama sottile", cover: "/images/books/lama-sottile.jpg", original: "The Subtle Knife", author: "Philip Pullman", year: 1997, shelf: "fantasy", series: "Queste oscure materie" },
    { title: "Il cannocchiale d'ambra", cover: "/images/books/cannocchiale-ambra.jpg", original: "The Amber Spyglass", author: "Philip Pullman", year: 2000, shelf: "fantasy", series: "Queste oscure materie" },

    { title: "The Bitcoin Standard", cover: "/images/books/bitcoin-standard.jpg", author: "Saifedean Ammous", year: 2018, shelf: "bitcoin" },
    { title: "The Fiat Standard", cover: "/images/books/fiat-standard.jpg", author: "Saifedean Ammous", year: 2021, shelf: "bitcoin" },
    { title: "Villaggio Bitcoin", cover: "/images/books/villaggio-bitcoin.jpg", author: "Valerio Dalla Costa", year: 2022, shelf: "bitcoin" },
    { title: "Mastering Bitcoin", cover: "/images/books/mastering-bitcoin.jpg", author: "Andreas M. Antonopoulos", year: 2014, shelf: "bitcoin" },
    { title: "Mastering the Lightning Network", cover: "/images/books/mastering-lightning.jpg", author: "A. M. Antonopoulos, O. Osuntokun, R. Pickhardt", year: 2021, shelf: "bitcoin" },
    { title: "To The Mooon", cover: "/images/books/to-the-mooon.jpg", author: "Giorgio Geroldi", shelf: "bitcoin" },

    { title: "The Praxeology of Privacy", cover: "/images/books/praxeology-privacy.jpg", author: "Max Hillebrand", year: 2026, shelf: "privacy" },
    { title: "Errore di sistema", cover: "/images/books/errore-sistema.jpg", original: "Permanent Record", author: "Edward Snowden", year: 2019, shelf: "privacy" },
    { title: "L'individuo sovrano", cover: "/images/books/individuo-sovrano.jpg", original: "The Sovereign Individual", author: "J. D. Davidson, W. Rees-Mogg", year: 1997, shelf: "privacy" },

    { title: "La denazionalizzazione della moneta", cover: "/images/books/denazionalizzazione.jpg", original: "Denationalisation of Money", author: "Friedrich A. von Hayek", year: 1976, shelf: "austriaca" },

    { title: "1984", cover: "/images/books/1984.jpg", original: "Nineteen Eighty-Four", author: "George Orwell", year: 1949, shelf: "politica" },
    { title: "Il mondo nuovo", cover: "/images/books/mondo-nuovo.jpg", original: "Brave New World", author: "Aldous Huxley", year: 1932, shelf: "politica" },

    { title: "LSD, il mio bambino difficile", cover: "/images/books/lsd-bambino.jpg", original: "LSD – Mein Sorgenkind", author: "Albert Hofmann", year: 1979, shelf: "psichedelici" },
    { title: "Canapa, una storia incredibile", cover: "/images/books/canapa.jpg", author: "Matteo Gracis", year: 2019, shelf: "psichedelici" },
    { title: "Medicina Sagrada", cover: "/images/books/medicina-sagrada.jpg", author: "Marcello Pamio", year: 2026, shelf: "salute" },
];
