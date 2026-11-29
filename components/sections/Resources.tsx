import { Container } from "@/components/ui/container"
import { WaitlistForm } from "@/components/sections/WaitlistForm"

const resources = [
    { name: "Sistema de gestión de clientes", tag: "Notion" },
    { name: "Calendario de contenidos estratégico" },
    { name: "Kit de bienvenida para clientes" },
]

const previewRows = [
    { client: "Cliente 01", stage: "Propuesta", next: "Dar seguimiento", tone: "gold" },
    { client: "Cliente 02", stage: "En curso", next: "Enviar avance", tone: "strong" },
    { client: "Cliente 03", stage: "Bienvenida", next: "Enviar kit", tone: "soft" },
    { client: "Cliente 04", stage: "Propuesta", next: "Agendar llamada", tone: "gold" },
]

const chipTone: Record<string, string> = {
    gold: "bg-brand-gold text-brand-wine",
    strong: "bg-heading text-surface",
    soft: "bg-band text-heading",
}

export function Resources() {
    return (
        <section id="recursos" className="bg-band py-16 md:py-28">
            <Container className="lg:px-20 flex flex-wrap gap-x-16 gap-y-10">
                <div className="lg:w-[200px] lg:shrink-0">
                    <span className="font-serif text-xl italic text-accent">Recursos</span>
                </div>

                <div data-reveal className="flex min-w-0 flex-[1_1_560px] flex-wrap items-center gap-x-20 gap-y-14">
                    <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-8">
                        <h2 className="max-w-[560px] font-serif text-[clamp(2rem,4vw,2.75rem)] font-normal leading-[1.15] tracking-[-0.01em] text-heading">
                            Mis procesos de agencia, listos para que los uses a tu ritmo.
                        </h2>
                        <p className="max-w-[500px] text-lg leading-[1.7] text-muted">
                            Plantillas de Notion, checklists y talleres grabados para que lo pongas en práctica sin
                            necesitar una sesión conmigo.
                        </p>

                        <ul className="flex max-w-[500px] flex-col border-b border-rule-strong">
                            {resources.map((item) => (
                                <li
                                    key={item.name}
                                    className="flex items-baseline justify-between gap-4 border-t border-rule-strong py-4 text-[17px] text-ink"
                                >
                                    <span>{item.name}</span>
                                    {item.tag && <span className="text-sm text-muted">{item.tag}</span>}
                                </li>
                            ))}
                        </ul>

                        <WaitlistForm />
                    </div>

                    <figure className="flex min-w-0 flex-[0_1_440px] flex-col gap-6">
                        <div className="relative w-full" aria-hidden="true">
                            <div className="absolute -bottom-3 -right-3 left-3 top-3 border sm:-bottom-5 sm:-right-5 sm:left-5 sm:top-5 border-rule bg-card" />
                            <div className="relative flex flex-col gap-6 border border-rule-strong bg-card p-5 sm:p-7">
                                <span className="font-serif text-xl text-heading">Sistema de gestión de clientes</span>
                                <div className="flex flex-col text-sm text-ink">
                                    <div className="flex gap-3 border-b border-rule-strong py-2.5 text-xs font-bold text-muted">
                                        <span className="min-w-0 flex-1">Cliente</span>
                                        <span className="min-w-0 flex-1">Etapa</span>
                                        <span className="min-w-0 flex-1">Siguiente paso</span>
                                    </div>
                                    {previewRows.map((row, i) => (
                                        <div
                                            key={row.client}
                                            className={`flex items-center gap-3 py-3.5 ${i < previewRows.length - 1 ? "border-b border-rule" : ""}`}
                                        >
                                            <span className="min-w-0 flex-1">{row.client}</span>
                                            <span className="min-w-0 flex-1">
                                                <span className={`px-2.5 py-[3px] text-xs ${chipTone[row.tone]}`}>{row.stage}</span>
                                            </span>
                                            <span className="min-w-0 flex-1">{row.next}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <figcaption className="mt-5 text-sm text-muted">
                            Vista previa ilustrativa de la plantilla.
                        </figcaption>
                    </figure>
                </div>
            </Container>
        </section>
    )
}
