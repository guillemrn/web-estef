import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './sanity/schemas'
import { singletonTypes } from './sanity/schemas/sections'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!

const singletons: { id: string; title: string }[] = [
    { id: 'heroSection', title: 'Inicio (portada)' },
    { id: 'servicesSection', title: 'Servicios' },
    { id: 'aboutSection', title: 'Sobre mí' },
    { id: 'contactSection', title: 'Contacto' },
]

export default defineConfig({
    basePath: '/studio',
    projectId,
    dataset,

    plugins: [
        structureTool({
            structure: (S) =>
                S.list()
                    .title('Contenido')
                    .items([
                        S.listItem()
                            .title('Secciones del sitio')
                            .child(
                                S.list()
                                    .title('Secciones del sitio')
                                    .items(
                                        singletons.map((s) =>
                                            S.listItem()
                                                .title(s.title)
                                                .id(s.id)
                                                .child(S.document().schemaType(s.id).documentId(s.id).title(s.title))
                                        )
                                    )
                            ),
                        S.divider(),
                        S.documentTypeListItem('post').title('Artículos del blog'),
                    ]),
        }),
        visionTool(),
    ],

    schema: {
        types: schemaTypes,
    },

    document: {
        // Las secciones son documentos únicos: no se crean ni se duplican ni se borran
        newDocumentOptions: (prev, { creationContext }) =>
            creationContext.type === 'global' ? prev.filter((t) => !singletonTypes.includes(t.templateId)) : prev,
        actions: (prev, { schemaType }) =>
            singletonTypes.includes(schemaType)
                ? prev.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
                : prev,
    },
})
