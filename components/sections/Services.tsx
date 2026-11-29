import { Container } from "@/components/ui/container"

const services = [
    {
        number: "01",
        title: "Consultoría 1:1",
        description: "Sesiones para ordenar ideas, decidir prioridades y salir con un plan claro.",
    },
    {
        number: "02",
        title: "Estrategia de marca",
        description: "Definimos qué te hace distinto y cómo contarlo, para que tu audiencia te reconozca al instante.",
    },
    {
        number: "03",
        title: "Desarrollo web",
        description: "Landing pages y sitios rápidos, hechos para que quien llega termine escribiéndote.",
    },
    {
        number: "04",
        title: "Social media",
        description: "Contenido con estrategia para construir una comunidad que sí conversa contigo.",
    },
    {
        number: "05",
        title: "Publicidad digital",
        description: "Campañas en Meta Ads y Google Ads medidas por lo que importa: ventas, no solo clics.",
    },
]

export function Services() {
    return (
        <section id="servicios" className="border-t border-rule py-16 md:py-28">
            <Container className="lg:px-20 flex flex-wrap gap-x-16 gap-y-10">
                <div className="lg:w-[200px] lg:shrink-0">
                    <span className="font-serif text-xl italic text-accent">Qué hago</span>
                </div>

                <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-14">
                    <h2 data-reveal className="max-w-[640px] font-serif text-[clamp(2rem,4vw,3rem)] font-normal leading-[1.15] tracking-[-0.01em] text-heading">
                        Elige cómo trabajamos, según el punto en que estés.
                    </h2>

                    <ol className="flex flex-col border-b border-rule">
                        {services.map((service, i) => (
                            <li
                                key={service.number}
                                data-reveal
                                style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
                                className="group flex flex-wrap items-baseline gap-x-8 gap-y-3 border-t border-rule py-8 hover:border-rule-strong"
                            >
                                <span className="w-10 shrink-0 text-[15px] text-accent transition-colors group-hover:text-heading">{service.number}</span>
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
