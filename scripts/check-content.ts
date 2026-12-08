// Comprueba que getSiteContent() responde y que el respaldo funciona: npx tsx --env-file=.env.local scripts/check-content.ts
import { getSiteContent } from "../sanity/lib/content"
import { defaults } from "../sanity/lib/content-defaults"
import { renderMarkup } from "../components/ui/markup"
getSiteContent().then((c) => {
  const same = JSON.stringify(c) === JSON.stringify(defaults)
  console.log("services:", c.services.items.length, "| hero.proof:", c.hero.proof.length, "| photo default:", c.hero.photo.isDefault)
  console.log("igual a defaults (Sanity vacío o sin red):", same)
  console.log("wa:", `https://wa.me/${c.contact.whatsappNumber}`)
  console.log("markup ok:", typeof renderMarkup)
})
