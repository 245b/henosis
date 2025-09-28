"use client";

import { useState } from "react";
import { roadmapItems } from "@/src/lib/roadmap";

type ColumnId = "now" | "next" | "later";

const order: ColumnId[] = ["now", "next", "later"];

export function RoadmapColumns() {
  const [items, setItems] = useState(roadmapItems);

  function move(id: string, direction: "forward" | "backward") {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const currentIndex = order.indexOf(item.status);
        const nextIndex = Math.min(
          Math.max(currentIndex + (direction === "forward" ? 1 : -1), 0),
          order.length - 1
        );
        return { ...item, status: order[nextIndex] };
      })
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {order.map((column) => (
        <div
          key={column}
          className="rounded-3xl border border-ring/60 bg-surface/70 p-6"
          aria-labelledby={`roadmap-${column}`}
        >
          <h3
            id={`roadmap-${column}`}
            className="text-xl font-semibold text-text-primary"
          >
            {column === "now" ? "Now" : column === "next" ? "Next" : "Later"}
          </h3>
          <ul className="mt-4 space-y-4">
            {items
              .filter((item) => item.status === column)
              .map((item) => (
                <li
                  key={item.id}
                  className="rounded-2xl border border-ring/50 bg-background/60 p-4 shadow-glass"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-text-primary">
                        {item.title}
                      </p>
                      <p className="mt-2 text-sm text-text-dim">{item.description}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        className="rounded-full border border-ring/60 px-2 py-1 text-xs text-text-dim transition-colors hover:text-text-primary"
                        onClick={() => move(item.id, "backward")}
                        aria-label="Move backward"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        className="rounded-full border border-ring/60 px-2 py-1 text-xs text-text-dim transition-colors hover:text-text-primary"
                        onClick={() => move(item.id, "forward")}
                        aria-label="Move forward"
                      >
                        →
                      </button>
                    </div>
                  </div>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
