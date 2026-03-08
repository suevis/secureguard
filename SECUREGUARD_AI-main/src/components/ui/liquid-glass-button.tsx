"use client"

import React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}

const liquidbuttonVariants = cva(
  "inline-flex items-center justify-center cursor-pointer whitespace-nowrap rounded-full font-medium transition-all duration-300",
  {
    variants: {
      variant: {
        default:
          "text-green-400 hover:scale-105",
      },
      size: {
        default: "h-10 px-6 text-sm",
        lg: "h-12 px-10 text-base",
        xl: "h-14 px-14 text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "xl",
    },
  }
)

export function LiquidButton({
  className,
  variant,
  size,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof liquidbuttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <>
      <Comp
        className={cn(
          "relative overflow-hidden rounded-full",
          liquidbuttonVariants({ variant, size }),
          className
        )}
        {...props}
      >
        {/* Liquid Glass Background */}
        <div className="absolute inset-0 rounded-full bg-green-500/10 backdrop-blur-md border border-green-400/40 shadow-[0_0_20px_rgba(0,255,150,0.4)]"></div>

        {/* Distortion Layer */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            backdropFilter: "url(#liquid-distortion)"
          }}
        />

        {/* Button Content */}
        <span className="relative z-10 tracking-widest">
          {children}
        </span>

      </Comp>

      <LiquidFilter />
    </>
  )
}

/* SVG DISTORTION FILTER */

function LiquidFilter() {
  return (
    <svg width="0" height="0">
      <filter id="liquid-distortion">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.02"
          numOctaves="3"
          seed="2"
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale="35"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  )
}