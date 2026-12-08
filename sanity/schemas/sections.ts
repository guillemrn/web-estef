import { defineArrayMember, defineField, defineType } from 'sanity'

const NOTE_EMPHASIS = 'Tip: rodea una palabra con *asteriscos* para ponerla en cursiva.'

const photoFields = (hint: string) => [
    defineField({
        name: 'photo',
        title: 'Foto',
        type: 'image',
        options: { hotspot: true },
        description: `${hint} Si la dejas vacía, se usa la foto actual del sitio.`,
    }),
    defineField({
        name: 'photoAlt',
        title: 'Descripción de la foto',
        type: 'string',
        description: 'Para personas con lector de pantalla y para Google. Ej: "Estefanía sonriendo con un libro".',
    }),
]

export const heroSection = defineType({
    name: 'heroSection',
    title: 'Inicio (portada)',
    type: 'document',
    fields: [
        defineField({ name: 'eyebrow', title: 'Línea superior', type: 'string' }),
        defineField({
            name: 'headline',
            title: 'Título principal',
            type: 'text',
            rows: 3,
            description: NOTE_EMPHASIS,
            validation: (r) => r.max(120),
        }),
        defineField({ name: 'subheadline', title: 'Texto de apoyo', type: 'text', rows: 3, validation: (r) => r.max(220) }),
        defineField({ name: 'primaryCta', title: 'Botón principal', type: 'string', description: 'Lleva a la sección de contacto.' }),
        defineField({ name: 'secondaryCta', title: 'Enlace secundario', type: 'string', description: 'Lleva a "Sobre mí".' }),
        defineField({
            name: 'proof',
            title: 'Datos de confianza',
            type: 'array',
            of: [defineArrayMember({ type: 'string' })],
            description: 'Frases cortas bajo los botones. Rodea con *asteriscos* lo que quieras en negritas.',
            validation: (r) => r.max(3),
        }),
        ...photoFields('Formato vertical funciona mejor (4:5).'),
        defineField({ name: 'photoName', title: 'Nombre bajo la foto', type: 'string' }),
        defineField({ name: 'photoRole', title: 'Descripción bajo la foto', type: 'string' }),
    ],
    preview: { prepare: () => ({ title: 'Inicio (portada)' }) },
})

export const servicesSection = defineType({
    name: 'servicesSection',
    title: 'Servicios',
    type: 'document',
    fields: [
        defineField({ name: 'label', title: 'Etiqueta de la sección', type: 'string' }),
        defineField({ name: 'title', title: 'Título', type: 'text', rows: 2, validation: (r) => r.max(120) }),
        defineField({
            name: 'items',
            title: 'Servicios',
            type: 'array',
            description: 'Arrastra para cambiar el orden. La numeración se genera sola.',
            of: [
                defineArrayMember({
                    type: 'object',
                    name: 'service',
                    fields: [
                        defineField({ name: 'title', title: 'Nombre', type: 'string', validation: (r) => r.required().max(50) }),
                        defineField({
                            name: 'description',
                            title: 'Descripción',
                            type: 'text',
                            rows: 3,
                            validation: (r) => r.required().max(180),
                        }),
                    ],
                    preview: { select: { title: 'title', subtitle: 'description' } },
                }),
            ],
            validation: (r) => r.min(1).max(8),
        }),
    ],
    preview: { prepare: () => ({ title: 'Servicios' }) },
})

export const aboutSection = defineType({
    name: 'aboutSection',
    title: 'Sobre mí',
    type: 'document',
    fields: [
        defineField({ name: 'label', title: 'Etiqueta de la sección', type: 'string' }),
        defineField({ name: 'title', title: 'Título', type: 'text', rows: 2, validation: (r) => r.max(100) }),
        defineField({
            name: 'paragraphs',
            title: 'Párrafos',
            type: 'array',
            of: [defineArrayMember({ type: 'text', rows: 4 })],
            validation: (r) => r.max(4),
        }),
        defineField({ name: 'quote', title: 'Frase destacada', type: 'string', validation: (r) => r.max(120) }),
        defineField({ name: 'statNumber', title: 'Cifra', type: 'string', description: 'Ej: +8' }),
        defineField({
            name: 'statText',
            title: 'Texto de la cifra',
            type: 'text',
            rows: 2,
            description: 'Un salto de línea se respeta en el sitio.',
        }),
        ...photoFields('Formato vertical (3:4).'),
    ],
    preview: { prepare: () => ({ title: 'Sobre mí' }) },
})

export const contactSection = defineType({
    name: 'contactSection',
    title: 'Contacto',
    type: 'document',
    fields: [
        defineField({ name: 'label', title: 'Etiqueta de la sección', type: 'string' }),
        defineField({ name: 'title', title: 'Título', type: 'text', rows: 2, validation: (r) => r.max(80) }),
        defineField({ name: 'intro', title: 'Texto de apoyo', type: 'text', rows: 3, validation: (r) => r.max(200) }),
        defineField({
            name: 'whatsappNumber',
            title: 'Número de WhatsApp',
            type: 'string',
            description: 'Solo dígitos, con lada de país. Ej: 5213312345678',
            validation: (r) => r.regex(/^\d{10,15}$/, { name: 'solo dígitos' }).warning('Usa solo dígitos, sin espacios ni +.'),
        }),
        defineField({ name: 'whatsappLabel', title: 'Texto del enlace de WhatsApp', type: 'string' }),
        defineField({
            name: 'whatsappMessage',
            title: 'Mensaje inicial de WhatsApp',
            type: 'text',
            rows: 2,
            description: 'Es lo que aparece escrito cuando alguien abre el chat.',
        }),
        defineField({ name: 'calendarUrl', title: 'Enlace de agenda', type: 'url', validation: (r) => r.uri({ scheme: ['https'] }) }),
        defineField({ name: 'calendarLabel', title: 'Texto del enlace de agenda', type: 'string' }),
        defineField({
            name: 'responseTime',
            title: 'Tiempo de respuesta',
            type: 'string',
            description: 'Ej: "2 días hábiles". Aparece bajo el botón del formulario como "Te respondo en …". Déjalo vacío para ocultarlo.',
        }),
    ],
    preview: { prepare: () => ({ title: 'Contacto' }) },
})

export const singletonTypes = ['heroSection', 'servicesSection', 'aboutSection', 'contactSection']
