"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

// Switches between the owner's and designer's prototype. Only the active side
// renders, so its Figma embed is the only one that loads.
export function RoleToggle({
  owner,
  designer,
}: {
  owner: React.ReactNode;
  designer: React.ReactNode;
}) {
  const [role, setRole] = useState<"owner" | "designer">("owner");

  return (
    <div className="flex flex-col gap-6">
      <div
        role="tablist"
        aria-label="View the prototype as"
        className="mx-auto inline-flex rounded-full bg-[color:var(--cs-panel)] p-1"
      >
        {(
          [
            ["owner", "Business owner"],
            ["designer", "Student designer"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            role="tab"
            aria-selected={role === key}
            onClick={() => setRole(key)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              role === key
                ? "bg-[#5b5fe9] text-white shadow-sm"
                : "text-[#16162a]/70 hover:text-[#16162a]"
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <div role="tabpanel">{role === "owner" ? owner : designer}</div>
    </div>
  );
}
