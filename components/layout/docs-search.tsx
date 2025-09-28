"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";
import Link from "next/link";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import type { SearchEntry } from "@/lib/search";

interface DocsSearchProps {
  entries: SearchEntry[];
}

export function DocsSearch({ entries }: DocsSearchProps) {
  const [query, setQuery] = useState("");
  const fuse = useMemo(
    () =>
      new Fuse(entries, {
        keys: ["title", "description", "body"],
        threshold: 0.3,
      }),
    [entries],
  );

  const results = query ? fuse.search(query).map((res) => res.item) : entries.slice(0, 5);

  return (
    <Command className="max-w-xl">
      <CommandInput placeholder="Search docs" value={query} onValueChange={setQuery} />
      <CommandList>
        <CommandEmpty>No matches</CommandEmpty>
        <CommandGroup heading="Results">
          {results.map((entry) => (
            <CommandItem key={entry.slug} value={entry.slug}>
              <Link href={`/docs/${entry.slug}`} className="flex flex-col">
                <span className="text-sm text-primary">{entry.title}</span>
                {entry.description && (
                  <span className="text-xs text-muted">{entry.description}</span>
                )}
              </Link>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  );
}
