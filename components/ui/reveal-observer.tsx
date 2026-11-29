"use client"

import { useEffect } from "react"

/**
 * Revela con un fade-up suave los elementos marcados con `data-reveal`
 * cuando entran al viewport. Sin JS o con reduced-motion todo se ve normal:
 * el estado oculto solo existe cuando <html> tiene la clase `reveal-ready`.
 */
export function RevealObserver() {
    useEffect(() => {
        if (!("IntersectionObserver" in window)) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

        const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible")
                        io.unobserve(entry.target)
                    }
                })
            },
            { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
        )

        document.documentElement.classList.add("reveal-ready")
        els.forEach((el) => {
            // Lo que ya quedó arriba del viewport (recarga a mitad de página) no se esconde
            if (el.getBoundingClientRect().bottom < 0) el.classList.add("is-visible")
            else io.observe(el)
        })

        return () => {
            io.disconnect()
            document.documentElement.classList.remove("reveal-ready")
        }
    }, [])

    return null
}
