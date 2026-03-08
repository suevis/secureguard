"use client"

import * as React from "react"
import * as AvatarPrimitive from "@radix-ui/react-avatar"

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(" ")
}

const Avatar = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Root
    ref={ref}
    className={cn(
      "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
      className
    )}
    {...props}
  />
))

const AvatarImage = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image
    ref={ref}
    className={cn("aspect-square h-full w-full", className)}
    {...props}
  />
))

const AvatarFallback = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    className={cn(
      "flex h-full w-full items-center justify-center rounded-full bg-gray-500 text-white",
      className
    )}
    {...props}
  />
))

export { Avatar, AvatarImage, AvatarFallback }