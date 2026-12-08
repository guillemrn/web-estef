"use client"

import { Container } from "@/components/ui/container"
import { motion } from "framer-motion"
import Image from "next/image"
import { Button } from "@/components/ui/Button"
import { renderMarkup } from "@/components/ui/markup"
import type { HeroContent } from "@/sanity/lib/content-defaults"

export function Hero({ content }: { content: HeroContent }) {
    return (
        <section id="inicio" className="overflow-x-clip pt-28 pb-16 md:pt-32 md:pb-28">
            <Container className="lg:px-20 flex flex-wrap items-center gap-x-24 gap-y-12 md:gap-y-16">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="flex min-w-0 flex-[1_1_520px] flex-col gap-8"
                >
                    <div className="flex items-center gap-4">
                        <span className="h-px w-10 bg-heading" aria-hidden="true" />
                        <span className="text-base text-muted">{content.eyebrow}</span>
                    </div>

                    <h1 className="font-serif font-normal text-[clamp(2.75rem,6vw,5.25rem)] leading-[1.06] tracking-[-0.02em] text-heading">
                        {renderMarkup(content.headline)}
                    </h1>

                    <p className="max-w-[500px] text-xl leading-relaxed text-muted">
                        {content.subheadline}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
                        <Button variant="primary" size="lg" href="#contacto" className="w-full sm:w-auto">
                            {content.primaryCta}
                        </Button>
                        <a
                            href="#sobre-mi"
                            className="group text-[17px] font-bold text-heading underline decoration-1 underline-offset-[6px]"
                        >
                            {content.secondaryCta} <span aria-hidden="true" className="inline-block motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1">→</span>
                        </a>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-x-10 gap-y-2 border-t border-rule pt-6 text-[15px] text-muted">
                        {content.proof.map((item) => (
                            <span key={item}>{renderMarkup(item, "strong")}</span>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.15 }}
                    className="flex min-w-0 flex-[0_1_440px] flex-col"
                >
                    <div className="group relative w-[calc(100%-12px)] sm:w-full">
                        <div className="absolute -bottom-3 -right-3 left-3 top-3 bg-strong motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-x-1.5 motion-safe:group-hover:-translate-y-1.5 sm:-bottom-7 sm:-right-7 sm:left-7 sm:top-7" aria-hidden="true" />
                        <div className="relative aspect-[5/6] w-full overflow-hidden bg-band sm:aspect-[4/5]">
                            {/* La foto trae las esquinas redondeadas "horneadas": el scale las recorta */}
                            <Image
                                src={content.photo.url}
                                alt={content.photo.alt}
                                fill
                                priority
                                sizes="(min-width: 1024px) 440px, 90vw"
                                className={content.photo.isDefault ? "scale-[1.12] object-cover object-[center_28%]" : "object-cover"}
                            />
                        </div>
                    </div>
                    <div className="mt-8 flex flex-col gap-0.5 md:mt-10">
                        <span className="font-serif text-[17px] italic text-heading">{content.photoName}</span>
                        <span className="text-sm text-muted">{content.photoRole}</span>
                    </div>
                </motion.div>
            </Container>
        </section>
    )
}
