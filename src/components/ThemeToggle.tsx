"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  // false during SSR and hydration, true once on the client
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  if (!mounted) return <span className="text-sm text-muted">---</span>;

  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="text-sm text-muted underline underline-offset-3 decoration-1 hover:decoration-2 cursor-pointer"
    >
      {resolvedTheme === "dark" ? "light" : "dark"}
    </button>
  );
}
