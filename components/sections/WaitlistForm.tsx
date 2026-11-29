"use client"

import { useState } from "react"
import { submitContactForm } from "@/app/actions"

type Status = "idle" | "sending" | "success" | "error"

// Reutiliza el mismo webhook del formulario de contacto: llega con
// tipoProyecto = "Lista de espera: recursos" para poder distinguirlo.
export function WaitlistForm() {
    const [email, setEmail] = useState("")
    const [status, setStatus] = useState<Status>("idle")

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            setStatus("error")
            return
        }
        setStatus("sending")
        const result = await submitContactForm({
            nombre: "Lista de espera",
            email,
            tipoProyecto: "Lista de espera: recursos",
            mensaje: "Quiero que me avisen cuando salgan los recursos digitales.",
        })
        if (result.success) {
            setEmail("")
            setStatus("success")
        } else {
            setStatus("error")
        }
    }

    if (status === "success") {
        return (
            <p role="status" className="fade-up max-w-[500px] text-[17px] leading-relaxed text-heading">
                Listo, te aviso en cuanto estén disponibles.
            </p>
        )
    }

    return (
        <form onSubmit={onSubmit} noValidate className="flex max-w-[500px] flex-col gap-3">
            <label htmlFor="aviso" className="text-[15px] text-muted">
                Estarán disponibles pronto. Déjame tu correo y te aviso.
            </label>
            <div className="flex flex-wrap gap-3">
                <input
                    id="aviso"
                    type="email"
                    autoComplete="email"
                    placeholder="tu@correo.com"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value)
                        if (status === "error") setStatus("idle")
                    }}
                    aria-invalid={status === "error"}
                    className="h-[52px] min-w-0 flex-[1_1_220px] rounded-full border border-heading bg-surface px-5 text-base text-ink placeholder:text-muted/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading"
                />
                <button
                    type="submit"
                    disabled={status === "sending"}
                    className="h-[52px] w-full rounded-full bg-heading px-7 sm:w-auto text-[15px] font-bold text-surface transition motion-safe:hover:-translate-y-0.5 active:scale-[0.98] hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading disabled:opacity-60"
                >
                    {status === "sending" ? "Enviando…" : "Avísame"}
                </button>
            </div>
            {status === "error" && (
                <p role="alert" className="text-sm text-heading">
                    No pude guardar tu correo. Revisa que esté bien escrito e inténtalo otra vez.
                </p>
            )}
        </form>
    )
}
