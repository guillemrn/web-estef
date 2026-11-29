import { Container } from "@/components/ui/container"
import Image from "next/image"

export function About() {
    return (
        <section id="sobre-mi" className="py-16 md:py-28">
            <Container className="lg:px-20 flex flex-wrap gap-x-16 gap-y-10">
                <div className="lg:w-[200px] lg:shrink-0">
                    <span className="font-serif text-xl italic text-accent">Sobre mí</span>
                </div>

                <div data-reveal className="flex min-w-0 flex-[1_1_560px] flex-wrap items-start gap-x-20 gap-y-14">
                    <div className="min-w-0 flex-[0_1_380px]">
                        <div className="relative aspect-[3/4] w-full overflow-hidden bg-band">
                            <Image
                                src="/about.jpeg"
                                alt="Estefanía - Mentora y estratega"
                                fill
                                sizes="(min-width: 1024px) 380px, 90vw"
                                className="object-cover"
                            />
                        </div>
                    </div>

                    <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-8">
                        <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-normal leading-[1.15] tracking-[-0.01em] text-heading">
                            No es solo marketing. Es tu historia contada bien.
                        </h2>

                        <div className="flex max-w-[560px] flex-col gap-5 text-lg leading-[1.7] text-muted">
                            <p>
                                Sé cómo se siente: tienes la visión y las ganas, pero pasarlas al mundo digital
                                abruma. Yo pongo la claridad y la parte técnica para que tu negocio no solo se vea
                                bien, también venda.
                            </p>
                            <p>
                                Trabajo 100% en línea, desde tu identidad visual hasta tu primera venta automatizada.
                            </p>
                        </div>

                        <blockquote className="mt-2 max-w-[520px] font-serif text-[22px] italic leading-[1.4] sm:text-[26px] text-heading">
                            “Tu historia es tu mejor estrategia de venta.”
                        </blockquote>

                        <div className="flex max-w-[560px] flex-wrap items-baseline gap-x-6 gap-y-4 border-t border-rule pt-7">
                            <span className="font-serif text-[56px] leading-none text-heading">+8</span>
                            <span className="text-base leading-normal text-muted">
                                años acompañando a emprendedores
                                <br />
                                entre estrategia y código
                            </span>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}
