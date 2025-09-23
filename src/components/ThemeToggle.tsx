"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`relative w-16 h-8 rounded-full transition-colors duration-300 ease-in-out ${
        isDark ? "bg-gray-700" : "bg-yellow-400"
      }`}
      aria-label="Toggle dark/light theme"
    >
      <span
        className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md transform transition-transform duration-300 ease-in-out ${
          isDark ? "translate-x-8" : "translate-x-1"
        } flex items-center justify-center`}
      >
        {isDark ? (
          // Moon icon
          <Moon className="w-4 h-4 text-gray-700" />
        ) : (
          // Sun icon
          <Sun className="w-4 h-4 text-yellow-500" />
        )}
      </span>
    </button>
  );
}
