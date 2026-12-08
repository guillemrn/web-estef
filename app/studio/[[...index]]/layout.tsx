export const metadata = {
    title: 'Sanity Studio',
    description: 'Panel de contenido del sitio',
    robots: { index: false, follow: false },
}

// El <html> y el <body> ya los pone app/layout.tsx; aquí solo se envuelve el Studio.
export default function StudioLayout({ children }: { children: React.ReactNode }) {
    return <div style={{ margin: 0, padding: 0 }}>{children}</div>
}
