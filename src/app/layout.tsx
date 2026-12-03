import './globals.css'
import type { Metadata } from 'next'
import { Fira_Mono, Fira_Sans, Montserrat } from 'next/font/google'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

const display = Montserrat({ subsets: ['latin'], weight: ['800', '900'], variable: '--font-display' })
const sans = Fira_Sans({
    subsets: ['latin'],
    weight: ['300', '400', '500', '600'],
    style: ['normal', 'italic'],
    variable: '--font-sans',
})
const mono = Fira_Mono({ subsets: ['latin'], weight: ['500'], variable: '--font-mono' })

const description = 'Insegno Bitcoin e costruisco strumenti per riprenderti soldi, dati e tempo. Developer, bitcoiner, buddista.'

export const metadata: Metadata = {
    metadataBase: new URL('https://alanbimbati.dev'),
    title: 'Alan Bimbati | Developer · Bitcoiner · Buddista',
    description,
    openGraph: {
        title: 'Alan Bimbati',
        description,
        url: 'https://alanbimbati.dev',
        siteName: 'Alan Bimbati',
        locale: 'it_IT',
        type: 'website',
        images: [{ url: '/images/og.png', width: 1200, height: 630, alt: 'Alan Bimbati' }],
    },
    twitter: { card: 'summary_large_image', title: 'Alan Bimbati', description, images: ['/images/og.png'] },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="it" className={`${display.variable} ${sans.variable} ${mono.variable} scroll-smooth`}>
            <body className="relative overflow-x-hidden">
                <Navbar />
                {children}
                <Footer />
            </body>
        </html>
    )
}
