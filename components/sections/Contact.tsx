"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { submitContactForm } from "@/app/actions";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const WHATSAPP_URL = `https://wa.me/5213317432164?text=${encodeURIComponent(
    "Hola Estefanía, vi tu sitio y me gustaría agendar una sesión contigo."
)}`;
const CALENDAR_URL = "https://calendar.app.google/Fr9Y8yLNPop24jhP9";

// Cuando Estefanía confirme su tiempo de respuesta, escríbelo aquí
// (ej. "2 días hábiles") y aparecerá bajo el botón.
const RESPONSE_TIME = "";

const projectTypes = [
    { value: "Estrategia", label: "Estrategia" },
    { value: "Web Design", label: "Web" },
    { value: "Branding", label: "Marca" },
    { value: "Otro", label: "Otro" },
];

const ContactFormSchema = z.object({
    nombre: z.string().min(2, "¿Cómo te llamas?"),
    email: z.string().email("Revisa tu correo: parece que le falta algo."),
    tipoProyecto: z.string().min(1, "Elige una opción."),
    mensaje: z.string().min(10, "Cuéntame un poco más (mínimo 10 caracteres)."),
});

type ContactFormValues = z.infer<typeof ContactFormSchema>;

const fieldClass =
    "w-full border-0 border-b bg-transparent font-serif text-xl text-brand-light placeholder:text-brand-sand/50 focus:outline-none focus-visible:border-brand-gold transition-colors";

export function Contact() {
    const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
    const [firstName, setFirstName] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<ContactFormValues>({
        resolver: zodResolver(ContactFormSchema),
        defaultValues: { nombre: "", email: "", tipoProyecto: "", mensaje: "" },
    });

    const onSubmit = async (data: ContactFormValues) => {
        setSubmitStatus("idle");
        const result = await submitContactForm(data);

        if (result.success) {
            setFirstName(data.nombre.trim().split(" ")[0]);
            setSubmitStatus("success");
            reset();
        } else {
            setSubmitStatus("error");
        }
    };

    const borderFor = (hasError: boolean) =>
        hasError ? "border-brand-gold" : "border-brand-champagne/55";

    return (
        <section id="contacto" className="bg-strong py-16 text-brand-champagne md:py-28">
            <Container className="lg:px-20 flex flex-wrap gap-x-16 gap-y-10">
                <div className="lg:w-[200px] lg:shrink-0">
                    <span className="font-serif text-xl italic text-brand-gold">Contacto</span>
                </div>

                <div data-reveal className="flex min-w-0 flex-[1_1_560px] flex-wrap items-start gap-x-24 gap-y-16">
                    {/* Canales directos */}
                    <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-8">
                        <h2 className="font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] font-normal leading-[1.1] tracking-[-0.01em] text-brand-light">
                            Hablemos de tu proyecto.
                        </h2>
                        <p className="max-w-[420px] text-lg leading-relaxed text-brand-sand">
                            Escríbeme por el canal que prefieras, o cuéntame tu idea en el formulario.
                        </p>
                        <div className="mt-2 flex max-w-[420px] flex-col border-b border-brand-champagne/30">
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex min-h-[64px] items-center justify-between gap-4 border-t border-brand-champagne/30 text-[19px] text-brand-light hover:underline underline-offset-4"
                            >
                                <span>Escríbeme por WhatsApp</span>
                                <span className="text-brand-gold motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1.5" aria-hidden="true">→</span>
                            </a>
                            <a
                                href={CALENDAR_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex min-h-[64px] items-center justify-between gap-4 border-t border-brand-champagne/30 text-[19px] text-brand-light hover:underline underline-offset-4"
                            >
                                <span>Agenda una sesión</span>
                                <span className="text-brand-gold motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1.5" aria-hidden="true">→</span>
                            </a>
                        </div>
                    </div>

                    {/* Formulario */}
                    <div className="min-w-0 flex-[1_1_440px]">
                        {submitStatus === "success" ? (
                            <div role="status" className="fade-up flex flex-col gap-4 py-6">
                                <h3 className="font-serif text-3xl font-normal text-brand-light">
                                    ¡Gracias, {firstName}!
                                </h3>
                                <p className="max-w-sm text-lg leading-relaxed text-brand-sand">
                                    Ya tengo tu mensaje
                                    {RESPONSE_TIME ? ` y te escribo en ${RESPONSE_TIME}.` : " y te escribo pronto."}
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-9">
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="nombre" className="text-[15px] text-brand-sand">
                                        Tu nombre
                                    </label>
                                    <input
                                        id="nombre"
                                        type="text"
                                        autoComplete="name"
                                        aria-invalid={!!errors.nombre}
                                        className={`${fieldClass} h-[52px] ${borderFor(!!errors.nombre)}`}
                                        {...register("nombre")}
                                    />
                                    {errors.nombre && (
                                        <p role="alert" className="text-sm text-brand-gold">{errors.nombre.message}</p>
                                    )}
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="email" className="text-[15px] text-brand-sand">
                                        Tu correo
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        autoComplete="email"
                                        placeholder="nombre@correo.com"
                                        aria-invalid={!!errors.email}
                                        className={`${fieldClass} h-[52px] ${borderFor(!!errors.email)}`}
                                        {...register("email")}
                                    />
                                    {errors.email && (
                                        <p role="alert" className="text-sm text-brand-gold">{errors.email.message}</p>
                                    )}
                                </div>

                                <fieldset className="flex flex-col gap-3.5">
                                    <legend className="mb-3.5 text-[15px] text-brand-sand">¿En qué te puedo ayudar?</legend>
                                    <div className="flex flex-wrap gap-2.5">
                                        {projectTypes.map((type) => (
                                            <label key={type.value} className="relative cursor-pointer">
                                                <input
                                                    type="radio"
                                                    value={type.value}
                                                    {...register("tipoProyecto")}
                                                    className="peer sr-only"
                                                />
                                                <span className="inline-flex min-h-[44px] items-center rounded-full border border-brand-champagne/55 px-[22px] text-[15px] text-brand-champagne transition motion-safe:peer-active:scale-95 hover:border-brand-champagne peer-checked:border-brand-gold peer-checked:bg-brand-gold peer-checked:font-bold peer-checked:text-brand-wine peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-gold">
                                                    {type.label}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                    {errors.tipoProyecto && (
                                        <p role="alert" className="text-sm text-brand-gold">{errors.tipoProyecto.message}</p>
                                    )}
                                </fieldset>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="mensaje" className="text-[15px] text-brand-sand">
                                        Cuéntame un poco más
                                    </label>
                                    <textarea
                                        id="mensaje"
                                        rows={3}
                                        aria-invalid={!!errors.mensaje}
                                        className={`${fieldClass} resize-none py-2 leading-normal ${borderFor(!!errors.mensaje)}`}
                                        {...register("mensaje")}
                                    />
                                    {errors.mensaje && (
                                        <p role="alert" className="text-sm text-brand-gold">{errors.mensaje.message}</p>
                                    )}
                                </div>

                                {submitStatus === "error" && (
                                    <p role="alert" className="max-w-md text-[15px] leading-relaxed text-brand-gold">
                                        No se pudo enviar tu mensaje. Revisa tu conexión e inténtalo otra vez, o escríbeme
                                        por WhatsApp.
                                    </p>
                                )}

                                <div>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="h-14 w-full rounded-full bg-brand-gold px-10 sm:w-auto text-[17px] font-bold text-brand-wine transition motion-safe:hover:-translate-y-0.5 active:scale-[0.98] hover:bg-[#ebcb85] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold disabled:opacity-60"
                                    >
                                        {isSubmitting ? "Enviando…" : "Enviar mensaje"}
                                    </button>
                                    {RESPONSE_TIME && (
                                        <p className="mt-4 text-[15px] text-brand-sand">Te respondo en {RESPONSE_TIME}.</p>
                                    )}
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </Container>
        </section>
    );
}
