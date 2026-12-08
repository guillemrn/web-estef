import { client } from './client'
import { urlForImage } from './image'
import { defaults, type ContentImage, type SiteContent } from './content-defaults'

const query = `{
  "hero": *[_id == "heroSection"][0],
  "services": *[_id == "servicesSection"][0],
  "about": *[_id == "aboutSection"][0],
  "contact": *[_id == "contactSection"][0]
}`

type Raw = Record<string, any> | null | undefined

const isFilled = (v: unknown) =>
    v !== undefined && v !== null && !(typeof v === 'string' && v.trim() === '') && !(Array.isArray(v) && v.length === 0)

/** Combina lo que hay en Sanity con el respaldo: lo vacío nunca pisa al default. */
function pick<T extends Record<string, any>>(raw: Raw, fallback: T, skip: string[] = []): T {
    const out: Record<string, any> = { ...fallback }
    if (!raw) return out as T
    for (const key of Object.keys(fallback)) {
        if (skip.includes(key)) continue
        if (isFilled(raw[key])) out[key] = raw[key]
    }
    return out as T
}

function pickImage(raw: Raw, fallback: ContentImage): ContentImage {
    if (!raw?.photo?.asset) return fallback
    return {
        url: urlForImage(raw.photo).width(1400).url(),
        alt: (typeof raw.photoAlt === 'string' && raw.photoAlt.trim()) || fallback.alt,
        isDefault: false,
    }
}

const cleanList = (v: unknown, fallback: string[]) =>
    Array.isArray(v) && v.filter((x) => typeof x === 'string' && x.trim()).length
        ? (v as string[]).filter((x) => typeof x === 'string' && x.trim())
        : fallback

export async function getSiteContent(): Promise<SiteContent> {
    let data: Record<string, Raw> = {}
    try {
        data = (await client.fetch(query)) ?? {}
    } catch (error) {
        console.error('Sanity no respondió; se usa el contenido por defecto.', error)
    }

    const hero = pick(data.hero, defaults.hero, ['photo', 'proof'])
    hero.proof = cleanList(data.hero?.proof, defaults.hero.proof)
    hero.photo = pickImage(data.hero, defaults.hero.photo)

    const services = pick(data.services, defaults.services, ['items'])
    const items = (data.services?.items ?? []).filter((i: any) => i?.title && i?.description)
    services.items = items.length ? items.map((i: any) => ({ title: i.title, description: i.description })) : defaults.services.items

    const about = pick(data.about, defaults.about, ['photo', 'paragraphs'])
    about.paragraphs = cleanList(data.about?.paragraphs, defaults.about.paragraphs)
    about.photo = pickImage(data.about, defaults.about.photo)

    const contact = pick(data.contact, defaults.contact)
    // El tiempo de respuesta vacío es válido (oculta la línea): no se rellena con el default
    contact.responseTime = typeof data.contact?.responseTime === 'string' ? data.contact.responseTime.trim() : defaults.contact.responseTime

    return { hero, services, about, contact }
}
