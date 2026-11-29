"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";

const navLinks = [
    { name: "Servicios", href: "#servicios" },
    { name: "Sobre mí", href: "#sobre-mi" },
    { name: "Recursos", href: "#recursos" },
    { name: "Blog", href: "#blog" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [progress, setProgress] = useState(0);
    const [active, setActive] = useState<string | null>(null);

    // Bloquear scroll al abrir menú
    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "unset";
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    // Fondo sólido al hacer scroll
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
            const max = document.documentElement.scrollHeight - window.innerHeight;
            setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Sección activa: la que cruza la franja central del viewport
    useEffect(() => {
        const ids = navLinks.map((l) => l.href.slice(1));
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setActive(e.target.id);
                });
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );
        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (el) io.observe(el);
        });
        const hero = document.getElementById("inicio");
        const heroIo = new IntersectionObserver(
            ([e]) => e.isIntersecting && setActive(null),
            { rootMargin: "-45% 0px -50% 0px" }
        );
        if (hero) heroIo.observe(hero);
        return () => {
            io.disconnect();
            heroIo.disconnect();
        };
    }, []);

    const menuVars = {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.25 } },
        exit: { opacity: 0, transition: { duration: 0.25 } },
    };

    const linkVars = {
        initial: { y: 24, opacity: 0 },
        animate: { y: 0, opacity: 1, transition: { duration: 0.4, ease: "easeOut" as const } },
        exit: { opacity: 0, transition: { duration: 0.15 } },
    };

    const containerVars = {
        animate: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
    };

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                    isScrolled || isOpen ? "py-3" : "py-6",
                    isScrolled && !isOpen
                        ? "bg-surface/90 backdrop-blur-md border-b border-rule"
                        : "bg-transparent"
                )}
            >
                <Container className="lg:px-20 flex items-center justify-between">
                    <Link href="/" className="relative z-50">
                        <span
                            className={cn(
                                "font-serif font-bold text-2xl tracking-tight transition-colors duration-300",
                                isOpen ? "text-brand-champagne" : "text-heading"
                            )}
                        >
                            estefanía.mkt
                        </span>
                    </Link>

                    {/* Escritorio */}
                    <nav className="hidden md:flex items-center gap-9">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                aria-current={active === link.href.slice(1) ? "true" : undefined}
                                className="link-underline text-base text-ink"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="flex items-center gap-4">
                            <ThemeToggle />
                            <Button variant="primary" href="#contacto">
                                Agenda una sesión
                            </Button>
                        </div>
                    </nav>

                    {/* Móvil */}
                    <div className="flex items-center gap-3 md:hidden">
                        <ThemeToggle />
                        <button
                            type="button"
                            onClick={() => setIsOpen(!isOpen)}
                            className="relative z-50 flex h-11 w-11 items-center justify-center text-heading focus-visible:outline focus-visible:outline-2 focus-visible:outline-heading"
                            aria-expanded={isOpen}
                            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                        >
                            {isOpen ? <X className="text-brand-champagne w-8 h-8" /> : <Menu className="w-8 h-8" />}
                        </button>
                    </div>
                </Container>
                <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-px w-full origin-left bg-accent transition-opacity duration-300"
                    style={{ transform: `scaleX(${progress})`, opacity: isScrolled && !isOpen ? 1 : 0 }}
                />
            </header>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        variants={menuVars}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        className="fixed inset-0 z-40 bg-strong flex flex-col justify-center px-6"
                    >
                        <motion.div
                            variants={containerVars}
                            initial="initial"
                            animate="animate"
                            className="flex flex-col gap-6"
                        >
                            {navLinks.map((link) => (
                                <motion.div key={link.name} variants={linkVars}>
                                    <Link
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className="font-serif text-5xl text-brand-champagne hover:text-brand-gold transition-colors block"
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}

                            <motion.div variants={linkVars} className="pt-8">
                                <Button
                                    variant="primary"
                                    size="lg"
                                    className="w-full"
                                    href="#contacto"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Agenda una sesión
                                </Button>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
