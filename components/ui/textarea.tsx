"use client";

import React from "react";

const TextareaComponent = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={`w-full px-3 py-2 border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none ${
      className || ""
    }`}
    {...props}
  />
));

TextareaComponent.displayName = "Textarea";

export const Textarea = TextareaComponent;
