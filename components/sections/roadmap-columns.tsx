"use client";

import { useState } from "react";
import { DragDropContext, Draggable, Droppable, type DropResult } from "@hello-pangea/dnd";
import { Card } from "@/components/ui/card";

const initialData = {
  now: [
    {
      id: "now-1",
      title: "Desktop workspace guardrails",
      detail: "Enforce path allowlists and diff approvals.",
    },
    {
      id: "now-2",
      title: "SequentialThinking monitor",
      detail: "Visualize the 30-minute reasoning lock.",
    },
  ],
  next: [
    {
      id: "next-1",
      title: "Plan diff explanations",
      detail: "Attach explainable summaries to history.json.",
    },
    {
      id: "next-2",
      title: "Trace replay CLI",
      detail: "Replay agen run sessions with deterministic timing.",
    },
  ],
  later: [
    {
      id: "later-1",
      title: "Cross-platform desktop",
      detail: "Bring Agen workspace semantics to macOS/Linux.",
    },
    {
      id: "later-2",
      title: "Custom MCP orchestrator",
      detail: "Declarative pipelines across proprietary servers.",
    },
  ],
};

export function RoadmapColumns() {
  const [columns, setColumns] = useState(initialData);

  function onDragEnd(result: DropResult) {
    if (!result.destination) return;
    const sourceCol = result.source.droppableId as keyof typeof columns;
    const destCol = result.destination.droppableId as keyof typeof columns;
    const sourceItems = Array.from(columns[sourceCol]);
    const [moved] = sourceItems.splice(result.source.index, 1);

    const destItems = sourceCol === destCol ? sourceItems : Array.from(columns[destCol]);
    destItems.splice(result.destination.index, 0, moved);

    setColumns({
      ...columns,
      [sourceCol]: sourceCol === destCol ? destItems : sourceItems,
      [destCol]: destItems,
    });
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid gap-6 md:grid-cols-3">
        {Object.entries(columns).map(([columnKey, items]) => (
          <Droppable droppableId={columnKey} key={columnKey}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="border-ring/40 bg-surface/70 flex min-h-[320px] flex-col gap-4 rounded-2xl border p-6 shadow-card"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
                  {columnKey}
                </h3>
                {items.map((item, index) => (
                  <Draggable draggableId={item.id} index={index} key={item.id}>
                    {(dragProvided) => (
                      <Card
                        ref={dragProvided.innerRef}
                        {...dragProvided.draggableProps}
                        {...dragProvided.dragHandleProps}
                        className="cursor-grab space-y-2 p-4 text-sm"
                      >
                        <p className="font-semibold text-primary">{item.title}</p>
                        <p className="text-muted">{item.detail}</p>
                      </Card>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}
