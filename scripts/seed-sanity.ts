/**
 * Carga el contenido actual del sitio en Sanity (una sola vez).
 *
 *   SANITY_WRITE_TOKEN=xxxx npx tsx --env-file=.env.local scripts/seed-sanity.ts
 *
 * El token se crea en sanity.io/manage → API → Tokens (permiso "Editor") y NO
 * se guarda en ningún archivo. Nunca pisa lo que ya esté escrito en el Studio (solo rellena
 * campos vacíos), así que es seguro repetirlo.
 */
import { createClient, type IdentifiedSanityDocumentStub } from "next-sanity"
import { defaults } from "../sanity/lib/content-defaults"

const token = process.env.SANITY_WRITE_TOKEN
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET

if (!token || !projectId || !dataset) {
    console.error("Falta SANITY_WRITE_TOKEN, NEXT_PUBLIC_SANITY_PROJECT_ID o NEXT_PUBLIC_SANITY_DATASET.")
    process.exit(1)
}

const client = createClient({ projectId, dataset, token, apiVersion: "2024-02-26", useCdn: false })

const withKeys = <T extends object>(items: T[]) => items.map((item, i) => ({ _key: `item-${i}`, ...item }))

const { hero, services, about, contact } = defaults

const docs: IdentifiedSanityDocumentStub[] = [
    {
        _id: "heroSection",
        _type: "heroSection",
        eyebrow: hero.eyebrow,
        headline: hero.headline,
        subheadline: hero.subheadline,
        primaryCta: hero.primaryCta,
        secondaryCta: hero.secondaryCta,
        proof: hero.proof,
        photoAlt: hero.photo.alt,
        photoName: hero.photoName,
        photoRole: hero.photoRole,
    },
    {
        _id: "servicesSection",
        _type: "servicesSection",
        label: services.label,
        title: services.title,
        items: withKeys(services.items.map((i) => ({ _type: "service", ...i }))),
    },
    {
        _id: "aboutSection",
        _type: "aboutSection",
        label: about.label,
        title: about.title,
        paragraphs: about.paragraphs,
        quote: about.quote,
        statNumber: about.statNumber,
        statText: about.statText,
        photoAlt: about.photo.alt,
    },
    { _id: "contactSection", _type: "contactSection", ...contact },
]

async function main() {
    const tx = client.transaction()
    docs.forEach((doc) => {
        tx.createIfNotExists(doc)
        // Si el documento ya existía (p. ej. vacío, creado al abrir el Studio),
        // se rellenan solo los campos que falten, sin pisar lo ya escrito.
        const { _id, _type, ...fields } = doc
        tx.patch(_id, (p) => p.setIfMissing(fields))
    })
    await tx.commit()
    console.log(`Listo: ${docs.length} secciones cargadas (las que ya existían no se tocaron).`)
    console.log("Las fotos siguen siendo las del sitio; sube una nueva en el Studio solo si quieres cambiarlas.")
}

main().catch((e) => {
    console.error(e)
    process.exit(1)
})
