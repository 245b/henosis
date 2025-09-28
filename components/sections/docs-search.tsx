"use client";

import Fuse from "fuse.js";
import { useMemo, useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import Link from "next/link";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

type DocIndexEntry = {
  slug: string;
  title: string;
  description: string;
  headings: string[];
};

export function DocsSearch() {
  const { data } = useSWR<DocIndexEntry[]>("/docs-search.json", fetcher);
  const [query, setQuery] = useState("");

  const fuse = useMemo(() => {
    if (!data) return null;
    return new Fuse(data, {
      keys: ["title", "description", "headings"],
      threshold: 0.3,
    });
  }, [data]);

  const results =
    query && fuse ? fuse.search(query).map((result) => result.item) : (data ?? []);

  return (
    <Command className="max-w-2xl">
      <CommandInput placeholder="Search docs" value={query} onValueChange={setQuery} />
      <CommandList>
        <CommandEmpty>No matches found.</CommandEmpty>
        <CommandGroup>
          {results?.map((entry) => (
            <CommandItem key={entry.slug}>
              <Link
                href={`/docs/${entry.slug}`}
                className="flex w-full flex-col text-left"
              >
                <span className="text-sm text-text-primary">{entry.title}</span>
                <span className="text-xs text-text-dim">{entry.description}</span>
              </Link>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  );
}
