import * as React from "react"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"
import { cn } from "@/lib/utils"

const CustomTooltipProvider = TooltipPrimitive.Provider
const CustomTooltipRoot = TooltipPrimitive.Root
const CustomTooltipTrigger = TooltipPrimitive.Trigger

const CustomTooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(
      "z-50 overflow-hidden rounded-md bg-white px-3 py-1.5 text-xs text-[#872739] shadow-md border border-[#872739]/20",
      className
    )}
    {...props}
  />
))
CustomTooltipContent.displayName = TooltipPrimitive.Content.displayName

export { CustomTooltipRoot, CustomTooltipTrigger, CustomTooltipContent, CustomTooltipProvider }
