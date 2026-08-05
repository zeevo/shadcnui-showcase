"use client";

import * as React from "react";

import { REGISTRY, type AnyComponent, type Entry, type Get } from "./registry";

/**
 * Components are passed by their shadcn export name, so the usual call site is a
 * barrel spread:
 *
 * ```tsx
 * import * as ui from "@/components/ui";
 * <ShadcnUIShowcase {...ui} />
 * ```
 *
 * A real barrel also exports non-components (`buttonVariants`, `cn`, hooks), so
 * the index signature is what keeps that spread legal. Lookup is by exact export
 * name, so those extras are never read.
 */
export type ShadcnUIShowcaseProps = { className?: string } & Record<string, unknown>;

class CardBoundary extends React.Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return <p className="text-sm text-muted-foreground">Failed to render.</p>;
    }
    return this.props.children;
  }
}

/**
 * Calls entry.render below the boundary. Inlining the call into ShowcaseCard
 * would run it while building CardBoundary's props, so a throw would escape.
 */
function EntryBody({ entry, get }: { entry: Entry; get: Get }) {
  return <>{entry.render(get)}</>;
}

function ShowcaseCard({ entry, get }: { entry: Entry; get: Get }) {
  return (
    <section className="mb-4 break-inside-avoid overflow-hidden rounded-xl border bg-card text-card-foreground">
      <header className="border-b px-4 py-2.5">
        <h3 className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
          {entry.title}
        </h3>
      </header>
      <div
        className={
          entry.layout === "stack"
            ? "flex flex-col gap-4 p-4"
            : "flex flex-wrap items-center gap-3 p-4"
        }
      >
        {/*
          Suspense is what makes the boundary useful during SSR: the server
          renderer never runs error boundaries, so without it one throwing
          component fails the whole page. With it, React emits the fallback and
          retries the subtree on the client, where CardBoundary can catch.
        */}
        <React.Suspense fallback={null}>
          <CardBoundary>
            <EntryBody entry={entry} get={get} />
          </CardBoundary>
        </React.Suspense>
      </div>
    </section>
  );
}

function ShadcnUIShowcase({ className, ...components }: ShadcnUIShowcaseProps) {
  const get: Get = (name) => components[name] as AnyComponent | undefined;
  const entries = REGISTRY.filter((entry) => entry.requires.every((name) => components[name]));

  return (
    <div className={["columns-1 gap-4 sm:columns-2 xl:columns-3", className].filter(Boolean).join(" ")}>
      {entries.map((entry) => (
        <ShowcaseCard key={entry.id} entry={entry} get={get} />
      ))}
    </div>
  );
}

export { ShadcnUIShowcase };
