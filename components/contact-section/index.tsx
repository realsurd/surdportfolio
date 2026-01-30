"use client";

import type React from "react";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { GiButtonFinger } from "react-icons/gi";
export function ContactSection() {
  const [formData, setFormData] = useState({
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log(formData);
  };

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 border-t border-border relative"
    >
      {/* Floating plus icon */}
      <div className="absolute top-8 right-8 lg:top-12 lg:right-12">
        <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-primary flex items-center justify-center">
          <Plus className="w-5 h-5 lg:w-6 lg:h-6 text-primary-foreground" />
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
            Connect With Me
          </h2>
          <p className="text-muted-foreground text-sm lg:text-base mb-8">
            My utilizing tools to create tech-savvy and user-friendly software
            interfaces.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="text-sm text-muted-foreground mb-2 block"
              >
                Enter Email
              </label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: (e as React.ChangeEvent<HTMLInputElement>).target
                      .value,
                  })
                }
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="text-sm text-muted-foreground mb-2 block"
              >
                Message
              </label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    message: (e as React.ChangeEvent<HTMLTextAreaElement>)
                      .target.value,
                  })
                }
                className="bg-input border-border text-foreground placeholder:text-muted-foreground min-h-30"
                placeholder="Your message..."
              />
            </div>
            <GiButtonFinger
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Connect Now ✓
            </GiButtonFinger>
          </form>
        </div>
      </div>
    </section>
  );
}
