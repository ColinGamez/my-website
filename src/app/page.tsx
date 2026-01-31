"use client";

import Link from "next/link";
import { Metadata } from "next";

// Note: metadata export doesn't work in client components
// Root layout metadata will be used

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/20 to-black pointer-events-none" />
      
      {/* Hero Section */}
      <div className="relative mx-auto max-w-4xl px-6 py-32 sm:py-40 lg:py-48">
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          {/* Headline */}
          <h1 className="text-5xl font-bold tracking-tight text-white leading-tight sm:text-6xl lg:text-7xl">
            I'm a full-stack developer. I mostly build tools and systems.
          </h1>
          
          {/* Subheading */}
          <p className="max-w-2xl text-xl text-zinc-400 leading-relaxed sm:text-2xl">
            Full-stack developer specializing in automation tooling, 
            data systems, and high-performance web applications.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:gap-6">
            <Link
              href="/projects"
              className="group inline-flex items-center justify-center rounded-lg bg-orange-500 px-8 py-4 text-base font-semibold text-black transition-all hover:bg-orange-400 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
              aria-label="View my projects"
            >
              View Projects
              <svg 
                className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-zinc-700 bg-black/50 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-zinc-600 hover:bg-zinc-900/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500"
              aria-label="Contact me"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
