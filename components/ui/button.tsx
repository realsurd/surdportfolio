"use client";

import React from "react";

const ButtonComponent = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => (
  <button
    ref={ref}
    className={`px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${
      className || ""
    }`}
    {...props}
  />
));

ButtonComponent.displayName = "Button";

export const Button = ButtonComponent;
