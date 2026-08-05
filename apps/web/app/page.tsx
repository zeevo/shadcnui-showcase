"use client";

// The showcase takes component references as props, and most of these are server
// components, so this page has to be a client component: functions cannot cross
// the RSC boundary.
import { ShadcnUIShowcase } from "shadcnui-showcase";
import { ModeToggle } from "@shadcn-showcase/ui/mode-toggle";

import * as ui from "@/components/ui";

export default function Home() {
  return (
    <main className="mx-auto min-h-full max-w-[1600px] px-6 py-10">
      <header className="mb-6 flex justify-end">
        <ModeToggle />
      </header>

      <ShadcnUIShowcase {...ui} />
    </main>
  );
}
