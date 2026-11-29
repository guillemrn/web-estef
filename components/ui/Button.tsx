import * as React from "react"
import { cn } from "@/lib/utils"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "outline" | "ghost"
    size?: "sm" | "md" | "lg"
    className?: string
    href?: string
    target?: string
}

const baseStyles =
    "inline-flex items-center justify-center rounded-full font-sans font-bold transition motion-safe:hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading disabled:opacity-50 disabled:pointer-events-none"

// El dorado es relleno con texto vino: se lee igual en modo claro y oscuro.
const variants = {
    primary: "bg-brand-gold text-brand-wine hover:bg-[#ebcb85]",
    outline: "border border-heading text-heading hover:bg-heading hover:text-surface",
    ghost: "text-heading hover:bg-band",
}

const sizes = {
    sm: "min-h-[44px] px-5 text-sm",
    md: "min-h-[44px] px-6 text-[15px]",
    lg: "min-h-[56px] px-9 text-[17px]",
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", href, target, children, ...props }, ref) => {
        const combinedClassName = cn(baseStyles, variants[variant], sizes[size], className)

        if (href) {
            return (
                <a
                    href={href}
                    target={target}
                    className={combinedClassName}
                    onClick={props.onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
                >
                    {children}
                </a>
            )
        }

        return (
            <button ref={ref} className={combinedClassName} {...props}>
                {children}
            </button>
        )
    }
)

Button.displayName = "Button"

export { Button }
