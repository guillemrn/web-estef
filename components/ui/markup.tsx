import * as React from "react"

/**
 * Convierte *palabra* en <em> (o <strong>) para que quien edita el contenido
 * pueda resaltar texto sin tocar HTML.
 */
export function renderMarkup(text: string, as: "em" | "strong" = "em"): React.ReactNode {
    const Tag = as
    return text.split(/(\*[^*]+\*)/g).map((part, i) =>
        part.startsWith("*") && part.endsWith("*") && part.length > 2 ? (
            as === "strong" ? (
                <strong key={i} className="text-heading">
                    {part.slice(1, -1)}
                </strong>
            ) : (
                <Tag key={i}>{part.slice(1, -1)}</Tag>
            )
        ) : (
            <React.Fragment key={i}>{part}</React.Fragment>
        )
    )
}
