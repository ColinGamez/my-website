"use client";

import { useState } from "react";

// Note: metadata export doesn't work in client components
// Metadata is handled via root layout template

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic will be added later
    console.log("Form submitted:", formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <main className="min-h-screen bg-black">
      <div className="mx-auto max-w-2xl px-6 py-24 sm:py-32">
        {/* Header */}
        <div className="mb-12 text-center animate-in fade-in slide-in-from-bottom-4">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Get in Touch
          </h1>
          <p className="mt-6 text-lg text-zinc-400 leading-relaxed">
            Open to remote roles, contract work, and interesting technical projects. 
            If you're building something challenging, let's talk.
          </p>
        </div>

        {/* Direct Email CTA */}
        <div className="mb-12 rounded-lg border border-zinc-800 bg-zinc-900/30 p-8 text-center animate-in fade-in slide-in-from-bottom-4 animate-delay-100">
          <p className="text-sm font-medium uppercase tracking-wider text-zinc-500">
            Email me directly
          </p>
          <a
            href="mailto:colin.kenny.dev@gmail.com"
            className="mt-3 block text-2xl font-semibold text-orange-500 transition-colors hover:text-orange-400"
          >
            colin.kenny.dev@gmail.com
          </a>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Field */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-zinc-300"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="mt-2 block w-full rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-white placeholder-zinc-500 transition-colors focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              placeholder="Your name"
            />
          </div>

          {/* Email Field */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-zinc-300"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="mt-2 block w-full rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-white placeholder-zinc-500 transition-colors focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              placeholder="you@example.com"
            />
          </div>

          {/* Message Field */}
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-zinc-300"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="mt-2 block w-full rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-white placeholder-zinc-500 transition-colors focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 resize-none"
              placeholder="Tell me about your project..."
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-orange-500 px-6 py-4 text-base font-semibold text-black transition-all hover:bg-orange-400 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
          >
            Send Message
          </button>

          <p className="text-center text-sm text-zinc-500">
            Form submission will be available soon. For now, please email directly.
          </p>
        </form>

        {/* Secondary Links */}
        <div className="mt-16 border-t border-zinc-800 pt-12 text-center">
          <p className="text-sm text-zinc-500">You can also find me on</p>
          <div className="mt-4 flex justify-center gap-6">
            <a
              href="https://github.com/ColinGamez"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 transition-colors hover:text-white"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/colin-kenny-330783350/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 transition-colors hover:text-white"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
