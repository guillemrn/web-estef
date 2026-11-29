import { Container } from "@/components/ui/container"
import Image from "next/image"
import Link from "next/link"
import { SanityPost } from "@/types/sanity"

import { client } from "@/sanity/lib/client"
import { urlForImage } from "@/sanity/lib/image"

export const revalidate = 60

async function getLatestPosts(): Promise<SanityPost[]> {
    const query = `*[_type == "post"] | order(publishedAt desc)[0...3] {
    _id,
    title,
    slug,
    publishedAt,
    excerpt,
    mainImage
  }`
    return client.fetch(query)
}

const fallbackImage =
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop"

function formatDate(date?: string) {
    if (!date) return "Próximamente"
    return new Date(date).toLocaleDateString("es-MX", { month: "long", year: "numeric" }).replace(" de ", " ")
}

function imageFor(post: SanityPost) {
    return post.mainImage ? urlForImage(post.mainImage).url() : fallbackImage
}

export async function LatestInsights() {
    const posts = await getLatestPosts()
    const [featured, ...rest] = posts ?? []

    return (
        <section id="blog" className="py-16 md:py-28">
            <Container className="lg:px-20 flex flex-wrap gap-x-16 gap-y-10">
                <div className="lg:w-[200px] lg:shrink-0">
                    <span className="font-serif text-xl italic text-accent">Blog</span>
                </div>

                <div data-reveal className="flex min-w-0 flex-[1_1_560px] flex-col gap-12">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4">
                        <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-normal leading-[1.15] tracking-[-0.01em] text-heading">
                            Lo último que he escrito
                        </h2>
                        <Link
                            href="/blog"
                            className="group text-base font-bold text-heading underline decoration-1 underline-offset-[6px]"
                        >
                            Ver todos los artículos <span aria-hidden="true" className="inline-block motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1">→</span>
                        </Link>
                    </div>

                    {featured ? (
                        <>
                            <Link
                                href={`/blog/${featured.slug?.current || "#"}`}
                                className="group flex flex-wrap items-center gap-x-12 gap-y-8"
                            >
                                <div className="relative aspect-[16/10] min-w-0 flex-[1_1_360px] overflow-hidden bg-band">
                                    <Image
                                        src={imageFor(featured)}
                                        alt={featured.mainImage?.alt || featured.title}
                                        fill
                                        sizes="(min-width: 1024px) 40vw, 90vw"
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
                                    <span className="block text-[15px] text-accent first-letter:uppercase">
                                        {formatDate(featured.publishedAt)}
                                    </span>
                                    <h3 className="font-serif text-[26px] font-normal leading-[1.25] sm:text-[32px] text-heading group-hover:underline decoration-1 underline-offset-4">
                                        {featured.title}
                                    </h3>
                                    {featured.excerpt && (
                                        <p className="text-[17px] leading-[1.65] text-muted">{featured.excerpt}</p>
                                    )}
                                    <span className="text-base font-bold text-heading">Leer artículo <span aria-hidden="true" className="inline-block motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1">→</span></span>
                                </div>
                            </Link>

                            {rest.length > 0 && (
                                <div className="grid gap-x-12 gap-y-10 border-t border-rule pt-10 sm:grid-cols-2">
                                    {rest.map((post) => (
                                        <Link
                                            key={post._id}
                                            href={`/blog/${post.slug?.current || "#"}`}
                                            className="group flex flex-col gap-3"
                                        >
                                            <span className="block text-sm text-accent first-letter:uppercase">
                                                {formatDate(post.publishedAt)}
                                            </span>
                                            <h3 className="font-serif text-2xl font-normal leading-snug text-heading group-hover:underline decoration-1 underline-offset-4">
                                                {post.title}
                                            </h3>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        <p className="text-lg text-muted">Pronto habrá artículos nuevos por aquí.</p>
                    )}
                </div>
            </Container>
        </section>
    )
}
