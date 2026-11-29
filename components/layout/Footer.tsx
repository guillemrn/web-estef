import { Container } from "@/components/ui/container"
import Link from "next/link"

const footerLinks = [
    { name: "Servicios", href: "#servicios" },
    { name: "Sobre mí", href: "#sobre-mi" },
    { name: "Blog", href: "#blog" },
    { name: "Instagram", href: "https://www.instagram.com/estefania.mkt", external: true },
]

const legalLinks = [
    { name: "Privacidad", href: "/privacidad" },
    { name: "Términos", href: "/terminos" },
]

export function Footer() {
    return (
        <footer className="border-t border-brand-champagne/20 bg-strong pb-10 pt-16 text-brand-sand">
            <Container className="lg:px-20 flex flex-col gap-12">
                <div className="flex flex-wrap items-start justify-between gap-x-16 gap-y-8">
                    <div className="flex max-w-[300px] flex-col gap-3">
                        <Link href="/" className="font-serif text-[22px] font-bold text-brand-gold">
                            estefanía.mkt
                        </Link>
                        <p className="text-[15px] leading-relaxed">
                            Estrategia de marca y desarrollo web para emprendedores.
                        </p>
                    </div>

                    <nav aria-label="Pie de página" className="flex flex-wrap gap-x-8 gap-y-3 text-base">
                        {footerLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                className="text-brand-champagne underline-offset-4 hover:underline"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-brand-champagne/20 pt-6 text-sm">
                    <p>© {new Date().getFullYear()} Estefanía García</p>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                        {legalLinks.map((link) => (
                            <Link key={link.name} href={link.href} className="underline-offset-4 hover:underline">
                                {link.name}
                            </Link>
                        ))}
                        <p>
                            Hecho por{" "}
                            <a
                                href="https://guillermoml.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline-offset-4 hover:underline"
                            >
                                Guillermo
                            </a>
                        </p>
                    </div>
                </div>
            </Container>
        </footer>
    )
}
