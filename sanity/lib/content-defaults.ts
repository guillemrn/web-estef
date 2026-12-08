/**
 * Contenido por defecto del sitio. Es el respaldo cuando un campo está vacío
 * en Sanity (o Sanity no responde) y también la carga inicial del Studio.
 */

export type ContentImage = { url: string; alt: string; isDefault: boolean }

export type HeroContent = {
    eyebrow: string
    headline: string
    subheadline: string
    primaryCta: string
    secondaryCta: string
    proof: string[]
    photoName: string
    photoRole: string
    photo: ContentImage
}

export type ServicesContent = {
    label: string
    title: string
    items: { title: string; description: string }[]
}

export type AboutContent = {
    label: string
    title: string
    paragraphs: string[]
    quote: string
    statNumber: string
    statText: string
    photo: ContentImage
}

export type ContactContent = {
    label: string
    title: string
    intro: string
    whatsappNumber: string
    whatsappLabel: string
    whatsappMessage: string
    calendarUrl: string
    calendarLabel: string
    responseTime: string
}

export type SiteContent = {
    hero: HeroContent
    services: ServicesContent
    about: AboutContent
    contact: ContactContent
}

export const defaults: SiteContent = {
    hero: {
        eyebrow: "Estrategia de marca y desarrollo web",
        headline: "Marketing con *alma*. Estrategia con *datos*.",
        subheadline: "Te ayudo a contar bien lo que haces y a tener un sitio que te traiga clientes.",
        primaryCta: "Agenda una sesión",
        secondaryCta: "Conóceme",
        proof: ["*Más de 8 años* acompañando marcas", "Trabajo *100% en línea*"],
        photoName: "Estefanía García",
        photoRole: "Estratega de marketing y desarrolladora web",
        photo: {
            url: "/estef-hero.png",
            alt: "Estefanía García sonriendo, sentada con un libro abierto",
            isDefault: true,
        },
    },
    services: {
        label: "Qué hago",
        title: "Elige cómo trabajamos, según el punto en que estés.",
        items: [
            {
                title: "Consultoría 1:1",
                description: "Sesiones para ordenar ideas, decidir prioridades y salir con un plan claro.",
            },
            {
                title: "Estrategia de marca",
                description:
                    "Definimos qué te hace distinto y cómo contarlo, para que tu audiencia te reconozca al instante.",
            },
            {
                title: "Desarrollo web",
                description: "Landing pages y sitios rápidos, hechos para que quien llega termine escribiéndote.",
            },
            {
                title: "Social media",
                description: "Contenido con estrategia para construir una comunidad que sí conversa contigo.",
            },
            {
                title: "Publicidad digital",
                description: "Campañas en Meta Ads y Google Ads medidas por lo que importa: ventas, no solo clics.",
            },
        ],
    },
    about: {
        label: "Sobre mí",
        title: "No es solo marketing. Es tu historia contada bien.",
        paragraphs: [
            "Sé cómo se siente: tienes la visión y las ganas, pero pasarlas al mundo digital abruma. Yo pongo la claridad y la parte técnica para que tu negocio no solo se vea bien, también venda.",
            "Trabajo 100% en línea, desde tu identidad visual hasta tu primera venta automatizada.",
        ],
        quote: "Tu historia es tu mejor estrategia de venta.",
        statNumber: "+8",
        statText: "años acompañando a emprendedores\nentre estrategia y código",
        photo: { url: "/about.jpeg", alt: "Estefanía - Mentora y estratega", isDefault: true },
    },
    contact: {
        label: "Contacto",
        title: "Hablemos de tu proyecto.",
        intro: "Escríbeme por el canal que prefieras, o cuéntame tu idea en el formulario.",
        whatsappNumber: "5213317432164",
        whatsappLabel: "Escríbeme por WhatsApp",
        whatsappMessage: "Hola Estefanía, vi tu sitio y me gustaría agendar una sesión contigo.",
        calendarUrl: "https://calendar.app.google/Fr9Y8yLNPop24jhP9",
        calendarLabel: "Agenda una sesión",
        responseTime: "",
    },
}
