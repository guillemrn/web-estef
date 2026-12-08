import { Container } from "@/components/ui/container"
import type { ServicesContent } from "@/sanity/lib/content-defaults"

export function Services({ content }: { content: ServicesContent }) {
    return (
        <section id="servicios" className="border-t border-rule py-16 md:py-28">
            <Container className="lg:px-20 flex flex-wrap gap-x-16 gap-y-10">
                <div className="lg:w-[200px] lg:shrink-0">
                    <span className="font-serif text-xl italic text-accent">{content.label}</span>
                </div>

                <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-14">
                    <h2 data-reveal className="max-w-[640px] font-serif text-[clamp(2rem,4vw,3rem)] font-normal leading-[1.15] tracking-[-0.01em] text-heading">
                        {content.title}
                    </h2>

                    <ol className="flex flex-col border-b border-rule">
                        {content.items.map((service, i) => (
                            <li
                                key={`${i}-${service.title}`}
                                data-reveal
                                style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
                                className="group flex flex-wrap items-baseline gap-x-8 gap-y-3 border-t border-rule py-8 hover:border-rule-strong"
                            >
                                <span className="w-10 shrink-0 text-[15px] text-accent transition-colors group-hover:text-heading">{String(i + 1).padStart(2, "0")}</span>
                                <h3 className="min-w-0 flex-[1_1_240px] font-serif text-[28px] font-normal text-heading motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-2">
                                    {service.title}
                                </h3>
                                <p className="min-w-0 flex-[2_1_320px] text-[17px] leading-relaxed text-muted">
                                    {service.description}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
            </Container>
        </section>
    )
}
