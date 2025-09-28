"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ReleaseBanner } from "./release-banner";
import { GradientText } from "./gradient-text";

export function Hero() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ReleaseBanner />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mt-10 text-5xl font-semibold text-text-primary md:text-6xl"
        >
          Agen — <GradientText>local-first terminal agent</GradientText> that plans,
          researches, and builds.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-text-dim"
        >
          MCP-native. Filesystem-aware. Review-driven. Each run executes a deterministic
          pipeline with traceable artifacts and human-in-the-loop control.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <Button asChild>
            <Link href="/download">Download preview</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/docs">Read the docs</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
