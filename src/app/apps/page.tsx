import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "apps | rabeeh t a",
  description: "Apps by rabeeh t a.",
};

const apps = projects.filter((project) => project.thumbnail && project.url);

function hostname(url: string) {
  const { host, pathname } = new URL(url);
  return host + pathname.replace(/\/$/, "");
}

export default function AppsPage() {
  return (
    <main className="max-w-xl mx-auto px-6 py-16">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-sm">← home</Link>
        <ThemeToggle />
      </div>

      <h1 className="mt-8 text-2xl font-semibold">apps</h1>
      <p className="mt-2 text-sm text-muted">things you can open and use right now.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {apps.map((app) => (
          <a
            key={app.name}
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden rounded-lg border border-border no-underline transition-colors hover:border-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
          >
            <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-border">
              <Image
                src={app.thumbnail!}
                alt={`${app.name} screenshot`}
                fill
                sizes="(min-width: 640px) 280px, 100vw"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="p-4">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-medium">{app.name}</h2>
                {app.tags?.[0] ? (
                  <span className="rounded-sm border border-border px-1.5 py-0.5 text-[11px] leading-none text-muted">
                    {app.tags[0]}
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-sm text-muted">{app.description}</p>
              <p className="mt-2 truncate text-xs text-muted">
                {hostname(app.url!)} <span aria-hidden="true">↗</span>
              </p>
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}
