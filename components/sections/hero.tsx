import { motion } from "framer-motion";
import Link from "next/link";
import { GradientText } from "@/components/gradient-text";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/container";
import { RELEASE_BANNER } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Container className="flex flex-col gap-12 py-24">
        <div className="border-amber/40 bg-amber/10 max-w-xl rounded-full border px-4 py-2 text-xs uppercase tracking-widest text-amber shadow-card">
          {RELEASE_BANNER}
        </div>
        <motion.h1
          className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight text-primary md:text-6xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Agen — <GradientText>local-first terminal agent</GradientText> that plans, researches, and
          builds.
        </motion.h1>
        <motion.p
          className="max-w-2xl text-lg text-muted"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          MCP-native. Filesystem-aware. Review-driven. Deterministic automation that respects your
          Desktop boundaries and keeps every artifact reproducible.
        </motion.p>
        <motion.div
          className="flex flex-col gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Button asChild size="lg">
            <Link href="/pricing">Join the preview</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/download">Download CLI</Link>
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
