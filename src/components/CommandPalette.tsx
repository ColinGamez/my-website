"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";

interface Command {
  id: string;
  label: string;
  path: string;
}

const commands: Command[] = [
  { id: "home", label: "Home", path: "/" },
  { id: "projects", label: "Projects", path: "/projects" },
  { id: "about", label: "About", path: "/about" },
  { id: "contact", label: "Contact", path: "/contact" },
];

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const pathname = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Filter commands based on search query
  const filteredCommands = commands.filter((command) =>
    command.label.toLowerCase().includes(query.toLowerCase())
  );

  // Reset selected index when filtered results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Handle keyboard shortcuts to open palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (!isOpen) {
          previousFocusRef.current = document.activeElement as HTMLElement;
        }
        setIsOpen((prev) => !prev);
        return;
      }

      // "/" key when not in input/textarea
      if (
        e.key === "/" &&
        !isOpen &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        previousFocusRef.current = document.activeElement as HTMLElement;
        setIsOpen(true);
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Handle keyboard navigation inside palette
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeAndResetFocus();
        return;
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < filteredCommands.length - 1 ? prev + 1 : prev
        );
        return;
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : 0));
        return;
      }

      if (e.key === "Enter" && filteredCommands.length > 0) {
        e.preventDefault();
        executeCommand(filteredCommands[selectedIndex]);
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, selectedIndex, filteredCommands]);

  // Focus input when palette opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const closeAndResetFocus = () => {
    setIsOpen(false);
    setQuery("");
    setSelectedIndex(0);
    
    // Return focus to previously focused element
    if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  };

  const executeCommand = (command: Command) => {
    router.push(command.path);
    closeAndResetFocus();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/80 backdrop-blur-sm pt-[20vh]"
      onClick={closeAndResetFocus}
      role="dialog"
      aria-modal="true"
      aria-labelledby="command-palette-label"
    >
      <div
        className="w-full max-w-lg rounded-lg border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/50"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hidden label for screen readers */}
        <h2 id="command-palette-label" className="sr-only">
          Command Palette
        </h2>

        {/* Search Input */}
        <div className="border-b border-zinc-800 p-4">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search commands..."
            className="w-full bg-transparent text-lg text-white placeholder-zinc-500 outline-none"
            autoComplete="off"
            aria-label="Search commands"
            aria-controls="command-list"
            aria-activedescendant={
              filteredCommands[selectedIndex]
                ? `command-${filteredCommands[selectedIndex].id}`
                : undefined
            }
          />
        </div>

        {/* Results List */}
        <div
          id="command-list"
          role="listbox"
          aria-label="Available commands"
          className="max-h-[400px] overflow-y-auto p-2"
        >
          {filteredCommands.length > 0 ? (
            filteredCommands.map((command, index) => {
              const isActive = index === selectedIndex;
              const isCurrent = pathname === command.path;
              const ariaSelected = isActive ? "true" : "false";

              return (
                <button
                  key={command.id}
                  id={`command-${command.id}`}
                  role="option"
                  aria-selected={ariaSelected}
                  onClick={() => executeCommand(command)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`w-full rounded-md px-4 py-3 text-left text-base font-medium transition-colors ${
                    isActive
                      ? "bg-orange-500/10 text-orange-500"
                      : "text-zinc-300 hover:bg-zinc-800/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{command.label}</span>
                    {isCurrent && (
                      <span className="text-xs text-zinc-500">Current</span>
                    )}
                  </div>
                </button>
              );
            })
          ) : (
            <div className="px-4 py-8 text-center text-zinc-500">
              No results found
            </div>
          )}
        </div>

        {/* Footer hint */}
        <div className="border-t border-zinc-800 px-4 py-3">
          <div className="flex items-center gap-4 text-xs text-zinc-500">
            <span>
              <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono">
                ↑↓
              </kbd>{" "}
              Navigate
            </span>
            <span>
              <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono">
                Enter
              </kbd>{" "}
              Select
            </span>
            <span>
              <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono">
                Esc
              </kbd>{" "}
              Close
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
