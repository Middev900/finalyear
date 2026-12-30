"use client";
import { useEffect, useLayoutEffect } from "react";
import { applyTheme, themeScript, toggleTheme } from "@/lib/theme";
import { Icon } from "./icons";

/** Sets the theme before the first paint. Only the server copy runs; the client type stops React's script warning. */
export function ThemeScript() {
  return (
    <script type={typeof window === "undefined" ? "text/javascript" : "text/plain"} suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: themeScript }} />
  );
}

/** Keeps the theme in step with the device setting and with other open tabs. */
export function ThemeSync() {
  // React clears the attribute on its development remount, so put it back before paint.
  useLayoutEffect(applyTheme, []);
  useEffect(() => {
    const device = window.matchMedia("(prefers-color-scheme: dark)");
    device.addEventListener("change", applyTheme);
    window.addEventListener("storage", applyTheme);
    return () => {
      device.removeEventListener("change", applyTheme);
      window.removeEventListener("storage", applyTheme);
    };
  }, []);
  return null;
}

/** CSS picks the icon and label, so the server never has to guess the theme. */
export function ThemeToggle({ className = "", labelClassName = "sr-only" }: { className?: string; labelClassName?: string }) {
  return (
    <button type="button" onClick={toggleTheme} className={`icon-btn ${className}`}>
      <Icon name="moon" className="dark:hidden" />
      <Icon name="sun" className="hidden dark:block" />
      <span className={labelClassName}>
        <span className="dark:hidden">Dark mode</span>
        <span className="hidden dark:inline">Light mode</span>
      </span>
    </button>
  );
}
